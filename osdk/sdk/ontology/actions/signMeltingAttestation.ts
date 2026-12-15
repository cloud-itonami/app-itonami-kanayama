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
    alloyComposition: {
      displayName: 'AlloyComposition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestationSigned: {
      displayName: 'AttestationSigned';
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
    drossRecoveryRate: {
      displayName: 'DrossRecoveryRate';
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
    meltTemperatureCelsius: {
      displayName: 'MeltTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    meltTimestamp: {
      displayName: 'MeltTimestamp';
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
   * Marks a melting attestation as signed off after furnace run completion and alloy verification.
   */
  export interface Params {
    readonly alloyComposition: ActionParam.PrimitiveType<'string'>;

    readonly attestationSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drossRecoveryRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly furnaceId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly meltTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly meltTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a melting attestation as signed off after furnace run completion and alloy verification.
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
 * Marks a melting attestation as signed off after furnace run completion and alloy verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alloyComposition
 * @param {ActionParam.PrimitiveType<"boolean">} [attestationSigned]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [drossRecoveryRate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} furnaceId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} meltTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [meltTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signMeltingAttestation extends ActionDefinition<signMeltingAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signMeltingAttestation';
    description: 'Marks a melting attestation as signed off after furnace run completion and alloy verification.';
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
