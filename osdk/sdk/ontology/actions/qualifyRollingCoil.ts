import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace qualifyRollingCoil {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coilId: {
      displayName: 'CoilId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coilQualified: {
      displayName: 'CoilQualified';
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
    finalThicknessMm: {
      displayName: 'FinalThicknessMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reductionRatio: {
      displayName: 'ReductionRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rollingTimestamp: {
      displayName: 'RollingTimestamp';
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
   * Sets the coil qualification flag to true after dimensional and metallurgical testing passes.
   */
  export interface Params {
    readonly coilId: ActionParam.PrimitiveType<'string'>;

    readonly coilQualified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalThicknessMm: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reductionRatio: ActionParam.PrimitiveType<'double'>;

    readonly rollingTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the coil qualification flag to true after dimensional and metallurgical testing passes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: qualifyRollingCoil.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<qualifyRollingCoil.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the coil qualification flag to true after dimensional and metallurgical testing passes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} coilId
 * @param {ActionParam.PrimitiveType<"boolean">} [coilQualified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} finalThicknessMm
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} reductionRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} [rollingTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface qualifyRollingCoil extends ActionDefinition<qualifyRollingCoil.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifyRollingCoil';
    description: 'Sets the coil qualification flag to true after dimensional and metallurgical testing passes.';
    displayName: 'Qualify Rolling Coil';
    modifiedEntities: {
      RollingAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: qualifyRollingCoil.ParamsDefinition;
    rid: 'ri.action.qualify-rolling-coil';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'qualify-rolling-coil';

    signatures: qualifyRollingCoil.Signatures;
  };
  apiName: 'qualifyRollingCoil';
  type: 'action';
  unsanitizedApiName: 'qualify-rolling-coil';
  osdkMetadata: typeof $osdkMetadata;
}

export const qualifyRollingCoil: qualifyRollingCoil = {
  apiName: 'qualifyRollingCoil',
  type: 'action',
  unsanitizedApiName: 'qualify-rolling-coil',
  osdkMetadata: $osdkMetadata,
};
