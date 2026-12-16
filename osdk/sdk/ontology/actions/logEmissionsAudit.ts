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
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dioxinFuranNgPerNm3: {
      displayName: 'DioxinFuranNgPerNm3';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    noxEmissionsMgPerHour: {
      displayName: 'NoxEmissionsMgPerHour';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    regulatoryCompliant: {
      displayName: 'RegulatoryCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Logs a periodic air emissions audit result including NOx and dioxin/furan measurements.
   */
  export interface Params {
    readonly auditPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dioxinFuranNgPerNm3?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly noxEmissionsMgPerHour: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly regulatoryCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a periodic air emissions audit result including NOx and dioxin/furan measurements.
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
 * Logs a periodic air emissions audit result including NOx and dioxin/furan measurements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} auditPeriodStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dioxinFuranNgPerNm3]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} noxEmissionsMgPerHour
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} [regulatoryCompliant]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logEmissionsAudit extends ActionDefinition<logEmissionsAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logEmissionsAudit';
    description: 'Logs a periodic air emissions audit result including NOx and dioxin/furan measurements.';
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
