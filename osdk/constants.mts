export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kanayama" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kanayama-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kanayamacircularmetallurgy" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKanayama" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kanayama Circular Metallurgy Ontology" as const;
export const ONTOLOGY_SUMMARY = "Closed-loop aluminum UBC recycling ontology tracking material flow from bale intake through melting, casting, rolling, and finishing to coil shipment with emissions and quality attestation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kanayama-circular-metallurgy-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IntakeRecord": "entityId",
  "MeltingAttestation": "entityId",
  "DcCastingAttestation": "entityId",
  "RollingAttestation": "entityId",
  "AirEmissionsAuditRecord": "entityId",
  "SilenRecyclingReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-intake-lot": {
    "objectType": "IntakeRecord",
    "primaryKey": "entityId"
  },
  "sign-melting-attestation": {
    "objectType": "MeltingAttestation",
    "primaryKey": "entityId"
  },
  "qualify-rolling-coil": {
    "objectType": "RollingAttestation",
    "primaryKey": "entityId"
  },
  "log-emissions-audit": {
    "objectType": "AirEmissionsAuditRecord",
    "primaryKey": "entityId"
  },
  "complete-silen-review": {
    "objectType": "SilenRecyclingReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
