import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logEmissionsAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditPeriodEnd: {
      displayName: 'AuditPeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    auditPeriodStart: {
      displayName: 'AuditPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    compliant: {
      displayName: 'Compliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noxPpm: {
      displayName: 'NoxPpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    particulateMatterUgM3: {
      displayName: 'ParticulateMatterUgM3';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    soxPpm: {
      displayName: 'SoxPpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates an air emissions audit record with measured pollutant concentrations and compliance determination.
   */
  export interface Params {
    readonly auditPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly noxPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly particulateMatterUgM3: ActionParam.PrimitiveType<'double'>;

    readonly soxPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates an air emissions audit record with measured pollutant concentrations and compliance determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logEmissionsAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logEmissionsAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates an air emissions audit record with measured pollutant concentrations and compliance determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} auditPeriodStart
 * @param {ActionParam.PrimitiveType<"boolean">} [compliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [noxPpm]
 * @param {ActionParam.PrimitiveType<"double">} particulateMatterUgM3
 * @param {ActionParam.PrimitiveType<"double">} [soxPpm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logEmissionsAudit extends ActionDefinition<logEmissionsAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logEmissionsAudit';
    description: 'Creates or updates an air emissions audit record with measured pollutant concentrations and compliance determination.';
    displayName: 'Log Emissions Audit';
    modifiedEntities: {
      AirEmissionsAuditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logEmissionsAudit.ParamsDefinition;
    rid: 'ri.action.log-emissions-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-emissions-audit';

    signatures: logEmissionsAudit.Signatures;
  };
  apiName: 'logEmissionsAudit';
  type: 'action';
  unsanitizedApiName: 'log-emissions-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const logEmissionsAudit: logEmissionsAudit = {
  apiName: 'logEmissionsAudit',
  type: 'action',
  unsanitizedApiName: 'log-emissions-audit',
  osdkMetadata: $osdkMetadata,
};
