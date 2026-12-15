import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeSilenReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    purityGrade: {
      displayName: 'PurityGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recoveryEfficiency: {
      displayName: 'RecoveryEfficiency';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reviewPeriod: {
      displayName: 'ReviewPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewTimestamp: {
      displayName: 'ReviewTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    siliconRecoveredKg: {
      displayName: 'SiliconRecoveredKg';
      multiplicity: false;
      nullable: false;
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
   * Finalizes a silicon recycling review with recovery efficiency and purity grade results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly purityGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly recoveryEfficiency: ActionParam.PrimitiveType<'double'>;

    readonly reviewPeriod: ActionParam.PrimitiveType<'string'>;

    readonly reviewTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly siliconRecoveredKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a silicon recycling review with recovery efficiency and purity grade results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeSilenReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeSilenReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a silicon recycling review with recovery efficiency and purity grade results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [purityGrade]
 * @param {ActionParam.PrimitiveType<"double">} recoveryEfficiency
 * @param {ActionParam.PrimitiveType<"string">} reviewPeriod
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} siliconRecoveredKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSilenReview extends ActionDefinition<completeSilenReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSilenReview';
    description: 'Finalizes a silicon recycling review with recovery efficiency and purity grade results.';
    displayName: 'Complete Silicon Recycling Review';
    modifiedEntities: {
      SilenRecyclingReview: {
        created: true;
        modified: false;
      };
    };
    parameters: completeSilenReview.ParamsDefinition;
    rid: 'ri.action.complete-silen-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-silen-review';

    signatures: completeSilenReview.Signatures;
  };
  apiName: 'completeSilenReview';
  type: 'action';
  unsanitizedApiName: 'complete-silen-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeSilenReview: completeSilenReview = {
  apiName: 'completeSilenReview',
  type: 'action',
  unsanitizedApiName: 'complete-silen-review',
  osdkMetadata: $osdkMetadata,
};
