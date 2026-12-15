import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIntakeLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alloySeries: {
      displayName: 'AlloySeries';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    baleId: {
      displayName: 'BaleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    grossWeightKg: {
      displayName: 'GrossWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    originFacility: {
      displayName: 'OriginFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qaPassed: {
      displayName: 'QaPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    qaTimestamp: {
      displayName: 'QaTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new UBC bale or scrap lot into the intake record with weight, origin, and alloy series data.
   */
  export interface Params {
    readonly alloySeries?: ActionParam.PrimitiveType<'string'> | null;

    readonly baleId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly originFacility: ActionParam.PrimitiveType<'string'>;

    readonly qaPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly qaTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new UBC bale or scrap lot into the intake record with weight, origin, and alloy series data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIntakeLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIntakeLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new UBC bale or scrap lot into the intake record with weight, origin, and alloy series data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [alloySeries]
 * @param {ActionParam.PrimitiveType<"string">} baleId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossWeightKg
 * @param {ActionParam.PrimitiveType<"string">} originFacility
 * @param {ActionParam.PrimitiveType<"boolean">} [qaPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [qaTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIntakeLot extends ActionDefinition<registerIntakeLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIntakeLot';
    description: 'Registers a new UBC bale or scrap lot into the intake record with weight, origin, and alloy series data.';
    displayName: 'Register Intake Lot';
    modifiedEntities: {
      IntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIntakeLot.ParamsDefinition;
    rid: 'ri.action.register-intake-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-intake-lot';

    signatures: registerIntakeLot.Signatures;
  };
  apiName: 'registerIntakeLot';
  type: 'action';
  unsanitizedApiName: 'register-intake-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIntakeLot: registerIntakeLot = {
  apiName: 'registerIntakeLot',
  type: 'action',
  unsanitizedApiName: 'register-intake-lot',
  osdkMetadata: $osdkMetadata,
};
