import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIntakeRecord = defineObject({
  apiName: "IntakeRecord",
  displayName: "Intake Record",
  pluralDisplayName: "Intake Records",
  description: "Tracks a UBC bale or scrap lot entering the recycling mill for quality assessment and alloy classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotIdentifier: str(),
    sourceFacility: str(),
    grossMassKg: dbl(),
    alloySeries: str(),
    qaPass: bool(),
    intakeTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeltingAttestation = defineObject({
  apiName: "MeltingAttestation",
  displayName: "Melting Attestation",
  pluralDisplayName: "Melting Attestations",
  description: "Attestation record for a furnace melt run, documenting temperature, hold time, and alloy composition verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    furnaceId: str(),
    meltTemperatureCelsius: dbl(),
    holdDurationSeconds: int(),
    compositionVerified: bool(),
    attestationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDcCastingAttestation = defineObject({
  apiName: "DcCastingAttestation",
  displayName: "DC Casting Attestation",
  pluralDisplayName: "DC Casting Attestations",
  description: "Attestation for a direct-chill casting run, recording coil geometry, cooling rate, and surface quality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    castCoilId: str(),
    coilDiameterMm: dbl(),
    coolingRateCelsiusPerSecond: dbl(),
    surfaceQualityGrade: str(),
    attestationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRollingAttestation = defineObject({
  apiName: "RollingAttestation",
  displayName: "Rolling Attestation",
  pluralDisplayName: "Rolling Attestations",
  description: "Attestation for a hot or cold rolling pass, documenting reduction ratio, exit thickness, and mechanical properties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coilId: str(),
    reductionRatioPercent: dbl(),
    exitThicknessMm: dbl(),
    mechanicalPropertiesVerified: bool(),
    attestationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirEmissionsAuditRecord = defineObject({
  apiName: "AirEmissionsAuditRecord",
  displayName: "Air Emissions Audit Record",
  pluralDisplayName: "Air Emissions Audit Records",
  description: "Audit record capturing stack emissions data, dioxin/furan levels, and regulatory compliance status for a production period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditPeriodStart: ts(),
    auditPeriodEnd: ts(),
    noxEmissionsMgPerHour: dbl(),
    dioxinFuranNgPerNm3: dbl(),
    regulatoryCompliant: bool(),
    auditTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenRecyclingReview = defineObject({
  apiName: "SilenRecyclingReview",
  displayName: "Silicon Recycling Review",
  pluralDisplayName: "Silicon Recycling Reviews",
  description: "Review record for silicon recovery from dross, tracking recovery yield and purity assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drossBatchId: str(),
    recoveryYieldPercent: dbl(),
    purityGrade: str(),
    reviewApproved: bool(),
    reviewTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeToMelting = defineLink({
  apiName: "intakeToMelting",
  one: {
    object: objIntakeRecord,
    metadata: {
      apiName: "meltingAttestations",
      displayName: "meltingAttestations",
      pluralDisplayName: "meltingAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeltingAttestation,
    metadata: {
      apiName: "sourceIntakeRecord",
      displayName: "sourceIntakeRecord",
      pluralDisplayName: "sourceIntakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeltingToDcCasting = defineLink({
  apiName: "meltingToDcCasting",
  one: {
    object: objMeltingAttestation,
    metadata: {
      apiName: "dcCastingAttestations",
      displayName: "dcCastingAttestations",
      pluralDisplayName: "dcCastingAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDcCastingAttestation,
    metadata: {
      apiName: "sourceMeltingAttestation",
      displayName: "sourceMeltingAttestation",
      pluralDisplayName: "sourceMeltingAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDcCastingToRolling = defineLink({
  apiName: "dcCastingToRolling",
  one: {
    object: objDcCastingAttestation,
    metadata: {
      apiName: "rollingAttestations",
      displayName: "rollingAttestations",
      pluralDisplayName: "rollingAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRollingAttestation,
    metadata: {
      apiName: "sourceDcCastingAttestation",
      displayName: "sourceDcCastingAttestation",
      pluralDisplayName: "sourceDcCastingAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeltingToEmissionsAudit = defineLink({
  apiName: "meltingToEmissionsAudit",
  one: {
    object: objMeltingAttestation,
    metadata: {
      apiName: "emissionsAuditRecords",
      displayName: "emissionsAuditRecords",
      pluralDisplayName: "emissionsAuditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirEmissionsAuditRecord,
    metadata: {
      apiName: "sourceMeltingAttestation",
      displayName: "sourceMeltingAttestation",
      pluralDisplayName: "sourceMeltingAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeltingToSiliconReview = defineLink({
  apiName: "meltingToSiliconReview",
  one: {
    object: objMeltingAttestation,
    metadata: {
      apiName: "siliconRecyclingReviews",
      displayName: "siliconRecyclingReviews",
      pluralDisplayName: "siliconRecyclingReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenRecyclingReview,
    metadata: {
      apiName: "sourceMeltingAttestation",
      displayName: "sourceMeltingAttestation",
      pluralDisplayName: "sourceMeltingAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kanayamaCircularMetallurgyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kanayamaCircularMetallurgyGovernedRecords",
      displayName: "kanayamaCircularMetallurgyGovernedRecords",
      pluralDisplayName: "kanayamaCircularMetallurgyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kanayamaCircularMetallurgyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kanayamaCircularMetallurgyDomainItems",
      displayName: "kanayamaCircularMetallurgyDomainItems",
      pluralDisplayName: "kanayamaCircularMetallurgyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterIntakeLot = defineCreateObjectAction({
  objectType: objIntakeRecord,
  apiName: "register-intake-lot",
  displayName: "Register Intake Lot",
  description: "Registers a new UBC bale or scrap lot into the intake queue with mass and alloy classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotIdentifier: reqStr(),
    sourceFacility: reqStr(),
    grossMassKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignMeltingAttestation = defineCreateObjectAction({
  objectType: objMeltingAttestation,
  apiName: "sign-melting-attestation",
  displayName: "Sign Melting Attestation",
  description: "Signs and finalizes a melting attestation after furnace run completion and composition verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    furnaceId: reqStr(),
    meltTemperatureCelsius: reqDbl(),
    holdDurationSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQualifyRollingCoil = defineCreateObjectAction({
  objectType: objRollingAttestation,
  apiName: "qualify-rolling-coil",
  displayName: "Qualify Rolling Coil",
  description: "Qualifies a rolled coil for downstream use by verifying mechanical properties against alloy specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coilId: reqStr(),
    reductionRatioPercent: reqDbl(),
    exitThicknessMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogEmissionsAudit = defineCreateObjectAction({
  objectType: objAirEmissionsAuditRecord,
  apiName: "log-emissions-audit",
  displayName: "Log Emissions Audit",
  description: "Logs a periodic air emissions audit result including NOx and dioxin/furan measurements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditPeriodStart: reqTs(),
    auditPeriodEnd: reqTs(),
    noxEmissionsMgPerHour: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSilenReview = defineCreateObjectAction({
  objectType: objSilenRecyclingReview,
  apiName: "complete-silen-review",
  displayName: "Complete Silicon Recycling Review",
  description: "Completes a dross silicon recovery review by recording yield and approving or rejecting the batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drossBatchId: reqStr(),
    recoveryYieldPercent: reqDbl(),
    purityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
