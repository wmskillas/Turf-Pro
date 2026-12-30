import { projectData } from "./projectData";

describe("versioned project data compatibility", () => {
  it("wraps a legacy flat project without changing its saved fields", () => {
    const legacy = { objects: [{ id: 1 }], price: "1.25", zoom: 110 };
    const versioned = projectData.toVersioned(legacy);
    expect(versioned.schemaVersion).toBe(1);
    expect(versioned.state).toEqual(legacy);
    expect(versioned.zones).toEqual([]);
    expect(projectData.toClientState(versioned)).toEqual(legacy);
  });

  it("keeps structured v1 collections when normalizing a saved record", () => {
    const stored = {
      schemaVersion: 1,
      state: { projectName: "Back yard" },
      zones: [{ id: "zone-1" }],
      materialAssignments: [{ zoneId: "zone-1", productId: "turf-1" }],
      priceSnapshots: [{ productId: "turf-1", pricePerSqFt: 2.1 }],
      productionRecommendations: [{ id: "rec-1" }],
      revisions: [{ id: "rev-1" }],
    };
    expect(projectData.toVersioned(stored)).toEqual(stored);
    expect(projectData.toClientState(stored)).toEqual({ projectName: "Back yard" });
  });

  it("fills missing v1 collections safely", () => {
    expect(projectData.toVersioned({ schemaVersion: 1, state: { zoom: 100 } })).toEqual({
      schemaVersion: 1, state: { zoom: 100 }, zones: [], materialAssignments: [],
      priceSnapshots: [], productionRecommendations: [], revisions: [],
    });
  });

  it("does not downgrade data written by a newer schema", () => {
    expect(() => projectData.toVersioned({ schemaVersion: 2, state: { zoom: 100 } })).toThrow();
    expect(projectData.schemaVersion({ schemaVersion: 2 })).toBe(2);
  });

  it("passes through unversioned legacy state when loading", () => {
    expect(projectData.toClientState({ objects: [], direction: "Toward house" })).toEqual({ objects: [], direction: "Toward house" });
  });
});