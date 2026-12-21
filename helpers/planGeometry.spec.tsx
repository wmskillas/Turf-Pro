import { calculateInstalledTurfArea, polygonArea, polygonIntersectionArea, polygonUnionArea, type PlanPolygon } from "./planGeometry";

const rectangle = (x: number, y: number, width: number, height: number): PlanPolygon => [
  { x, y }, { x: x + width, y }, { x: x + width, y: y + height }, { x, y: y + height },
];

const circle = (radius: number, count = 48): PlanPolygon =>
  Array.from({ length: count }, (_, index) => {
    const angle = index * Math.PI * 2 / count;
    return { x: radius + radius * Math.cos(angle), y: radius + radius * Math.sin(angle) };
  });

const semicircle = (radius: number, count = 25): PlanPolygon =>
  Array.from({ length: count }, (_, index) => {
    const angle = Math.PI + index * Math.PI / (count - 1);
    return { x: radius + radius * Math.cos(angle), y: 2 * radius + radius * Math.sin(angle) };
  });

describe("planGeometry installed-area calculations", () => {
  it("counts a circular turf shape from its curved polygon boundary", () => {
    const expected = Math.PI * 5 * 5;
    expect(polygonArea(circle(5))).toBeCloseTo(expected, 0);
    expect(calculateInstalledTurfArea({ useWholeYard: false, propertyArea: 0, excludedArea: 0, turfPolygons: [circle(5)], excludedPolygons: [] })).toBe(78);
  });

  it("counts a semicircular turf shape as approximately half a circle", () => {
    const expected = Math.PI * 5 * 5 / 2;
    expect(polygonArea(semicircle(5))).toBeCloseTo(expected, 0);
    expect(calculateInstalledTurfArea({ useWholeYard: false, propertyArea: 0, excludedArea: 0, turfPolygons: [semicircle(5)], excludedPolygons: [] })).toBe(39);
  });

  it("unions overlapping turf shapes without double-counting shared area", () => {
    expect(polygonUnionArea([rectangle(0, 0, 10, 10), rectangle(5, 0, 10, 10)])).toBeCloseTo(150, 6);
    expect(calculateInstalledTurfArea({ useWholeYard: false, propertyArea: 0, excludedArea: 0, turfPolygons: [rectangle(0, 0, 10, 10), rectangle(5, 0, 10, 10)], excludedPolygons: [] })).toBe(150);
  });

  it("subtracts only the true turf/exclusion intersection", () => {
    const turf = [rectangle(0, 0, 10, 10)];
    const exclusion = [rectangle(5, 5, 10, 10)];
    expect(polygonIntersectionArea(turf, exclusion)).toBeCloseTo(25, 6);
    expect(calculateInstalledTurfArea({ useWholeYard: false, propertyArea: 0, excludedArea: 0, turfPolygons: turf, excludedPolygons: exclusion })).toBe(75);
  });

  it("uses the measured property area minus exclusions for whole-yard mode", () => {
    expect(calculateInstalledTurfArea({ useWholeYard: true, propertyArea: 925, excludedArea: 125, turfPolygons: [], excludedPolygons: [] })).toBe(800);
  });

  it("returns zero when no custom turf shape has been drawn", () => {
    expect(calculateInstalledTurfArea({ useWholeYard: false, propertyArea: 925, excludedArea: 0, turfPolygons: [], excludedPolygons: [] })).toBe(0);
  });
});