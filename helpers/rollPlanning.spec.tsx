import { rollPlanning } from "./rollPlanning";

describe("rollPlanning", () => {
  it("rounds each cut up to a whole foot before adding the two-foot allowance", () => {
    expect(rollPlanning(24.01)).toEqual([{ rawLength: 24.01, orderedLength: 27 }]);
    expect(rollPlanning(24)).toEqual([{ rawLength: 24, orderedLength: 26 }]);
  });

  it("keeps an exact 98-foot raw cut within the 100-foot ordered limit", () => {
    expect(rollPlanning(98)).toEqual([{ rawLength: 98, orderedLength: 100 }]);
  });

  it("splits longer runs into separately orderable cuts no longer than 100 feet", () => {
    const pieces = rollPlanning(198.4);
    expect(pieces.length).toBe(3);
    expect(pieces[0].rawLength).toBe(98);
    expect(pieces[1].rawLength).toBe(98);
    expect(pieces[2].rawLength).toBeCloseTo(2.4, 8);
    expect(pieces.map(piece => piece.orderedLength)).toEqual([100, 100, 5]);
    expect(pieces.every(piece => piece.orderedLength <= 100)).toBeTrue();
    expect(pieces.reduce((sum, piece) => sum + piece.rawLength, 0)).toBeCloseTo(198.4, 8);
  });

  it("returns no cuts for invalid or non-positive lengths", () => {
    expect(rollPlanning(0)).toEqual([]);
    expect(rollPlanning(-4)).toEqual([]);
    expect(rollPlanning(Number.NaN)).toEqual([]);
  });
});