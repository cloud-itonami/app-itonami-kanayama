import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signMeltingAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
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
    compositionVerified: {
      displayName: 'CompositionVerified';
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
    furnaceId: {
      displayName: 'FurnaceId';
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
    holdDurationSeconds: {
      displayName: 'HoldDurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    meltTemperatureCelsius: {
      displayName: 'MeltTemperatureCelsius';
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
   * Signs and finalizes a melting attestation after furnace run completion and composition verification.
   */
  export interface Params {
    readonly attestationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compositionVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly furnaceId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdDurationSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly meltTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Signs and finalizes a melting attestation after furnace run completion and composition verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signMeltingAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signMeltingAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Signs and finalizes a melting attestation after furnace run completion and composition verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [compositionVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} furnaceId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} holdDurationSeconds
 * @param {ActionParam.PrimitiveType<"double">} meltTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signMeltingAttestation extends ActionDefinition<signMeltingAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signMeltingAttestation';
    description: 'Signs and finalizes a melting attestation after furnace run completion and composition verification.';
    displayName: 'Sign Melting Attestation';
    modifiedEntities: {
      MeltingAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: signMeltingAttestation.ParamsDefinition;
    rid: 'ri.action.sign-melting-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-melting-attestation';

    signatures: signMeltingAttestation.Signatures;
  };
  apiName: 'signMeltingAttestation';
  type: 'action';
  unsanitizedApiName: 'sign-melting-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const signMeltingAttestation: signMeltingAttestation = {
  apiName: 'signMeltingAttestation',
  type: 'action',
  unsanitizedApiName: 'sign-melting-attestation',
  osdkMetadata: $osdkMetadata,
};
