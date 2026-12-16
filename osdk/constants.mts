export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kanayama" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kanayama-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kanayamacircularmetallurgy" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKanayama" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kanayama Circular Metallurgy Ontology" as const;
export const ONTOLOGY_SUMMARY = "Closed-loop aluminum UBC recycling ontology tracking material flow from intake through melting, casting, rolling, and emissions audit with attestation-gated state transitions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kanayamaCircularMetallurgyToRepositoryAnchor",
    "fromObject": "IntakeRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kanayamaCircularMetallurgyToCanonicalParent",
    "fromObject": "IntakeRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
