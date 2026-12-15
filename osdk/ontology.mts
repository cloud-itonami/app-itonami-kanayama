import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kanayama under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIntakeRecord = defineObject({
  apiName: "IntakeRecord",
  displayName: "Intake Record",
  pluralDisplayName: "Intake Records",
  description: "Tracks a UBC bale or scrap lot received at the mill for processing, including origin, weight, and QA inspection results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    baleId: str(),
    originFacility: str(),
    grossWeightKg: dbl(),
    alloySeries: str(),
    qaPassed: bool(),
    qaTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeltingAttestation = defineObject({
  apiName: "MeltingAttestation",
  displayName: "Melting Attestation",
  pluralDisplayName: "Melting Attestations",
  description: "Attests to the melt run in the furnace cell, recording temperature, alloy composition, and dross recovery metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    furnaceId: str(),
    meltTemperatureCelsius: dbl(),
    alloyComposition: str(),
    drossRecoveryRate: dbl(),
    meltTimestamp: ts(),
    attestationSigned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDcCastingAttestation = defineObject({
  apiName: "DcCastingAttestation",
  displayName: "DC Casting Attestation",
  pluralDisplayName: "DC Casting Attestations",
  description: "Records the DC casting run producing a slab or coil precursor, including cooling parameters and surface quality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slabId: str(),
    castingSpeedMmPerSec: dbl(),
    surfaceQualityGrade: str(),
    castingTimestamp: ts(),
    attestationSigned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRollingAttestation = defineObject({
  apiName: "RollingAttestation",
  displayName: "Rolling Attestation",
  pluralDisplayName: "Rolling Attestations",
  description: "Attests to hot or cold rolling passes, recording reduction ratios, thickness, and coil qualification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coilId: str(),
    reductionRatio: dbl(),
    finalThicknessMm: dbl(),
    rollingTimestamp: ts(),
    coilQualified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirEmissionsAuditRecord = defineObject({
  apiName: "AirEmissionsAuditRecord",
  displayName: "Air Emissions Audit Record",
  pluralDisplayName: "Air Emissions Audit Records",
  description: "Documents periodic air emissions audit results for the mill, including particulate matter, NOx, and SOx measurements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditPeriodStart: ts(),
    auditPeriodEnd: ts(),
    particulateMatterUgM3: dbl(),
    noxPpm: dbl(),
    soxPpm: dbl(),
    compliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenRecyclingReview = defineObject({
  apiName: "SilenRecyclingReview",
  displayName: "Silicon Recycling Review",
  pluralDisplayName: "Silicon Recycling Reviews",
  description: "Reviews silicon recovery from dross and slag streams, tracking recovery efficiency and purity metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewPeriod: str(),
    siliconRecoveredKg: dbl(),
    recoveryEfficiency: dbl(),
    purityGrade: str(),
    reviewTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeltingToCasting = defineLink({
  apiName: "meltingToCasting",
  one: {
    object: objMeltingAttestation,
    metadata: {
      apiName: "castingAttestations",
      displayName: "castingAttestations",
      pluralDisplayName: "castingAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDcCastingAttestation,
    metadata: {
      apiName: "meltingAttestations",
      displayName: "meltingAttestations",
      pluralDisplayName: "meltingAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCastingToRolling = defineLink({
  apiName: "castingToRolling",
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
      apiName: "castingAttestations",
      displayName: "castingAttestations",
      pluralDisplayName: "castingAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeltingToDrossReview = defineLink({
  apiName: "meltingToDrossReview",
  one: {
    object: objMeltingAttestation,
    metadata: {
      apiName: "recyclingReviews",
      displayName: "recyclingReviews",
      pluralDisplayName: "recyclingReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenRecyclingReview,
    metadata: {
      apiName: "meltingAttestations",
      displayName: "meltingAttestations",
      pluralDisplayName: "meltingAttestations",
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
      apiName: "emissionsAudits",
      displayName: "emissionsAudits",
      pluralDisplayName: "emissionsAudits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirEmissionsAuditRecord,
    metadata: {
      apiName: "meltingAttestations",
      displayName: "meltingAttestations",
      pluralDisplayName: "meltingAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterIntakeLot = defineCreateObjectAction({
  objectType: objIntakeRecord,
  apiName: "register-intake-lot",
  displayName: "Register Intake Lot",
  description: "Registers a new UBC bale or scrap lot into the intake record with weight, origin, and alloy series data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    baleId: reqStr(),
    originFacility: reqStr(),
    grossWeightKg: reqDbl(),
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
  description: "Marks a melting attestation as signed off after furnace run completion and alloy verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    furnaceId: reqStr(),
    meltTemperatureCelsius: reqDbl(),
    alloyComposition: reqStr(),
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
  description: "Sets the coil qualification flag to true after dimensional and metallurgical testing passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coilId: reqStr(),
    reductionRatio: reqDbl(),
    finalThicknessMm: reqDbl(),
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
  description: "Creates or updates an air emissions audit record with measured pollutant concentrations and compliance determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditPeriodStart: reqTs(),
    auditPeriodEnd: reqTs(),
    particulateMatterUgM3: reqDbl(),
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
  description: "Finalizes a silicon recycling review with recovery efficiency and purity grade results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewPeriod: reqStr(),
    siliconRecoveredKg: reqDbl(),
    recoveryEfficiency: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
