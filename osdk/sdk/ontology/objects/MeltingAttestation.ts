import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IntakeRecord } from './IntakeRecord.js';
import type { DcCastingAttestation } from './DcCastingAttestation.js';
import type { AirEmissionsAuditRecord } from './AirEmissionsAuditRecord.js';
import type { SilenRecyclingReview } from './SilenRecyclingReview.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MeltingAttestation {
  export type PropertyKeys =
    | 'attestationTimestamp'
    | 'canonicalTargetId'
    | 'compositionVerified'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'furnaceId'
    | 'governanceStatus'
    | 'holdDurationSeconds'
    | 'meltTemperatureCelsius'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dcCastingAttestations: DcCastingAttestation.ObjectSet;
    readonly emissionsAuditRecords: AirEmissionsAuditRecord.ObjectSet;
    readonly siliconRecyclingReviews: SilenRecyclingReview.ObjectSet;
    readonly sourceIntakeRecord: $SingleLinkAccessor<IntakeRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationTimestamp'
     */
    readonly attestationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompositionVerified'
     */
    readonly compositionVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FurnaceId'
     */
    readonly furnaceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoldDurationSeconds'
     */
    readonly holdDurationSeconds: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeltTemperatureCelsius'
     */
    readonly meltTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MeltingAttestation, MeltingAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeltingAttestation.Props = keyof MeltingAttestation.Props,
  > = $Osdk.Instance<MeltingAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeltingAttestation.Props = keyof MeltingAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MeltingAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MeltingAttestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MeltingAttestation.ObjectSet;
    props: MeltingAttestation.Props;
    linksType: MeltingAttestation.Links;
    strictProps: MeltingAttestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MeltingAttestation';
    description: 'Attestation record for a furnace melt run, documenting temperature, hold time, and alloy composition verification.';
    displayName: 'Melting Attestation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      dcCastingAttestations: $ObjectMetadata.Link<DcCastingAttestation, true>;
      emissionsAuditRecords: $ObjectMetadata.Link<AirEmissionsAuditRecord, true>;
      siliconRecyclingReviews: $ObjectMetadata.Link<SilenRecyclingReview, true>;
      sourceIntakeRecord: $ObjectMetadata.Link<IntakeRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationTimestamp'
       */
      attestationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompositionVerified'
       */
      compositionVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FurnaceId'
       */
      furnaceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoldDurationSeconds'
       */
      holdDurationSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeltTemperatureCelsius'
       */
      meltTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MeltingAttestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MeltingAttestation = {
  type: 'object',
  apiName: 'MeltingAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MeltingAttestation',
  },
} satisfies MeltingAttestation & { internalDoNotUseMetadata: { rid: string } } as MeltingAttestation;
