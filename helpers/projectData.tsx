type ProjectDataRecord = Record<string, unknown>;

type VersionedProjectDataV1 = {
  schemaVersion: 1;
  state: ProjectDataRecord;
  zones: unknown[];
  materialAssignments: unknown[];
  priceSnapshots: unknown[];
  productionRecommendations: unknown[];
  revisions: unknown[];
};

/** Backward-compatible project data envelope for future multi-zone workflows. */
export const projectData = {
  currentSchemaVersion: 1 as const,

  schemaVersion(value: unknown): number {
    if (!value || typeof value !== "object" || Array.isArray(value)) return 0;
    const version = (value as ProjectDataRecord).schemaVersion;
    return typeof version === "number" && Number.isInteger(version) && version > 0 ? version : 0;
  },

  toVersioned(value: ProjectDataRecord): VersionedProjectDataV1 {
    const version = this.schemaVersion(value);
    if (version > this.currentSchemaVersion) {
      throw new Error(`Project data schema version ${version} is newer than this app supports`);
    }
    if (version === 1) {
      const stored = value as unknown as VersionedProjectDataV1;
      return {
        schemaVersion: 1,
        state: stored.state && typeof stored.state === "object" && !Array.isArray(stored.state) ? stored.state : {},
        zones: Array.isArray(stored.zones) ? stored.zones : [],
        materialAssignments: Array.isArray(stored.materialAssignments) ? stored.materialAssignments : [],
        priceSnapshots: Array.isArray(stored.priceSnapshots) ? stored.priceSnapshots : [],
        productionRecommendations: Array.isArray(stored.productionRecommendations) ? stored.productionRecommendations : [],
        revisions: Array.isArray(stored.revisions) ? stored.revisions : [],
      };
    }

    // Legacy projects keep every existing field intact inside `state`.
    return {
      schemaVersion: 1,
      state: { ...value },
      zones: [],
      materialAssignments: [],
      priceSnapshots: [],
      productionRecommendations: [],
      revisions: [],
    };
  },

  toClientState(value: unknown): ProjectDataRecord {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    const record = value as ProjectDataRecord;
    if (this.schemaVersion(record) === 1) {
      const state = record.state;
      return state && typeof state === "object" && !Array.isArray(state) ? { ...(state as ProjectDataRecord) } : {};
    }
    // Preserve unknown future payloads so the save endpoint can refuse unsafe downgrades.
    return { ...record };
  },
};