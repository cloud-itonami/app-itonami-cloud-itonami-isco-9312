import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrewMember } from './CrewMember.js';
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

export namespace HeavyLiftExoskeleton {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hydraulicPressureMpa'
    | 'lastServiceAt'
    | 'payloadCapacityKg'
    | 'serviceIntervalDays'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly usingCrewMembers: $SingleLinkAccessor<CrewMember>;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HydraulicPressureMpa'
     */
    readonly hydraulicPressureMpa: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastServiceAt'
     */
    readonly lastServiceAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PayloadCapacityKg'
     */
    readonly payloadCapacityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceIntervalDays'
     */
    readonly serviceIntervalDays: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HeavyLiftExoskeleton, HeavyLiftExoskeleton.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HeavyLiftExoskeleton.Props = keyof HeavyLiftExoskeleton.Props,
  > = $Osdk.Instance<HeavyLiftExoskeleton, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HeavyLiftExoskeleton.Props = keyof HeavyLiftExoskeleton.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HeavyLiftExoskeleton extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HeavyLiftExoskeleton';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HeavyLiftExoskeleton.ObjectSet;
    props: HeavyLiftExoskeleton.Props;
    linksType: HeavyLiftExoskeleton.Links;
    strictProps: HeavyLiftExoskeleton.StrictProps;
    requiredProps: 'entityId';
    apiName: 'HeavyLiftExoskeleton';
    description: 'A wearable exoskeleton unit assisting workers with heavy material handling on site.';
    displayName: 'Heavy-Lift Exoskeleton';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      usingCrewMembers: $ObjectMetadata.Link<CrewMember, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HydraulicPressureMpa'
       */
      hydraulicPressureMpa: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastServiceAt'
       */
      lastServiceAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PayloadCapacityKg'
       */
      payloadCapacityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceIntervalDays'
       */
      serviceIntervalDays: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.HeavyLiftExoskeleton';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const HeavyLiftExoskeleton = {
  type: 'object',
  apiName: 'HeavyLiftExoskeleton',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HeavyLiftExoskeleton',
  },
} satisfies HeavyLiftExoskeleton & { internalDoNotUseMetadata: { rid: string } } as HeavyLiftExoskeleton;
