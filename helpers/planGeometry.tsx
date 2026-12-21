export type PlanPoint = { x: number; y: number };
export type PlanPolygon = PlanPoint[];

/** Square-foot geometry helpers shared by object labels and installed-area totals. */
export const polygonArea = (points: PlanPolygon) =>
  Math.abs(points.reduce((sum, point, index) => {
    const next = points[(index + 1) % points.length];
    return sum + point.x * next.y - next.x * point.y;
  }, 0)) / 2;

/** Calculate combined coverage without double-counting overlapping turf shapes. */
export const polygonUnionArea = (polygons: PlanPolygon[]) => {
  if (!polygons.length) return 0;
  const xs: number[] = [...polygons.flatMap(polygon => polygon.map(point => point.x))];
  const edges = polygons.flatMap(polygon => polygon.map((a, index) => ({ a, b: polygon[(index + 1) % polygon.length] })));
  for (let i = 0; i < edges.length; i++) for (let j = i + 1; j < edges.length; j++) {
    const { a, b } = edges[i], { a: c, b: d } = edges[j];
    const denominator = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x);
    if (Math.abs(denominator) < 1e-9) continue;
    const t = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / denominator;
    const u = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / denominator;
    if (t > 0 && t < 1 && u > 0 && u < 1) xs.push(a.x + t * (b.x - a.x));
  }
  const sorted = [...new Set(xs)].sort((a, b) => a - b);
  let area = 0;
  for (let i = 0; i < sorted.length - 1; i++) {
    const left = sorted[i], right = sorted[i + 1], middle = (left + right) / 2;
    if (right - left < 1e-8) continue;
    const spans = polygons.flatMap(polygon => {
      const hits: number[] = [];
      for (let j = 0; j < polygon.length; j++) {
        const a = polygon[j], b = polygon[(j + 1) % polygon.length];
        if ((a.x <= middle && b.x > middle) || (b.x <= middle && a.x > middle)) hits.push(a.y + (middle - a.x) * (b.y - a.y) / (b.x - a.x));
      }
      hits.sort((a, b) => a - b);
      const intervals: [number, number][] = [];
      for (let j = 0; j + 1 < hits.length; j += 2) intervals.push([hits[j], hits[j + 1]]);
      return intervals;
    }).sort((a, b) => a[0] - b[0]);
    let covered = 0, start: number | null = null, end: number | null = null;
    for (const [a, b] of spans) {
      if (start === null) { start = a; end = b; }
      else if (a > (end as number)) { covered += (end as number) - start; start = a; end = b; }
      else end = Math.max(end as number, b);
    }
    if (start !== null) covered += (end as number) - start;
    area += (right - left) * covered;
  }
  return area;
};

/** Calculate only the true shared footprint between turf and exclusion polygons. */
export const polygonIntersectionArea = (first: PlanPolygon[], second: PlanPolygon[]) => {
  if (!first.length || !second.length) return 0;
  const all = [...first, ...second];
  const edges = all.flatMap(polygon => polygon.map((a, index) => ({ a, b: polygon[(index + 1) % polygon.length] })));
  const xs: number[] = [...all.flatMap(polygon => polygon.map(point => point.x))];
  for (let i = 0; i < edges.length; i++) for (let j = i + 1; j < edges.length; j++) {
    const { a, b } = edges[i], { a: c, b: d } = edges[j];
    const denominator = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x);
    if (Math.abs(denominator) < 1e-9) continue;
    const t = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / denominator;
    const u = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / denominator;
    if (t > 1e-8 && t < 1 - 1e-8 && u > 1e-8 && u < 1 - 1e-8) xs.push(a.x + t * (b.x - a.x));
  }
  const spansAt = (polygons: PlanPolygon[], x: number): [number, number][] => polygons.flatMap(polygon => {
    const hits: number[] = [];
    for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i], b = polygon[(i + 1) % polygon.length];
      if ((a.x <= x && b.x > x) || (b.x <= x && a.x > x)) hits.push(a.y + (x - a.x) * (b.y - a.y) / (b.x - a.x));
    }
    hits.sort((a, b) => a - b);
    const spans: [number, number][] = [];
    for (let i = 0; i + 1 < hits.length; i += 2) spans.push([hits[i], hits[i + 1]]);
    return spans;
  });
  const union = (spans: [number, number][]) => {
    const sorted = spans.sort((a, b) => a[0] - b[0]), output: [number, number][] = [];
    for (const span of sorted) {
      const last = output[output.length - 1];
      if (last && span[0] <= last[1]) last[1] = Math.max(last[1], span[1]);
      else output.push([...span] as [number, number]);
    }
    return output;
  };
  const sorted = [...new Set(xs)].sort((a, b) => a - b);
  let area = 0;
  for (let i = 0; i < sorted.length - 1; i++) {
    const left = sorted[i], right = sorted[i + 1];
    if (right - left < 1e-8) continue;
    const middle = (left + right) / 2, a = union(spansAt(first, middle)), b = union(spansAt(second, middle));
    let overlap = 0;
    for (const [low, high] of a) for (const [otherLow, otherHigh] of b) overlap += Math.max(0, Math.min(high, otherHigh) - Math.max(low, otherLow));
    area += (right - left) * overlap;
  }
  return area;
};

/** Net installed area uses the turf union and subtracts only actual exclusion overlap. */
export const calculateInstalledTurfArea = (args: {
  useWholeYard: boolean;
  propertyArea: number;
  excludedArea: number;
  turfPolygons: PlanPolygon[];
  excludedPolygons: PlanPolygon[];
}) => {
  if (args.useWholeYard) return Math.round(Math.max(0, args.propertyArea - args.excludedArea));
  if (!args.turfPolygons.length) return 0;
  return Math.round(Math.max(0, polygonUnionArea(args.turfPolygons) - polygonIntersectionArea(args.turfPolygons, args.excludedPolygons)));
};