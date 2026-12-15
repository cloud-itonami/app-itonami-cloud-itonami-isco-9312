import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace serviceHeavyLiftExoskeleton {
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
    hydraulicPressureMpa: {
      displayName: 'HydraulicPressureMpa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lastServiceAt: {
      displayName: 'LastServiceAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    payloadCapacityKg: {
      displayName: 'PayloadCapacityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    serviceIntervalDays: {
      displayName: 'ServiceIntervalDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Performs mandatory maintenance service on the exoskeleton and resets the service interval counter.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hydraulicPressureMpa: ActionParam.PrimitiveType<'double'>;

    readonly lastServiceAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly payloadCapacityKg: ActionParam.PrimitiveType<'double'>;

    readonly serviceIntervalDays: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs mandatory maintenance service on the exoskeleton and resets the service interval counter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: serviceHeavyLiftExoskeleton.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<serviceHeavyLiftExoskeleton.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs mandatory maintenance service on the exoskeleton and resets the service interval counter.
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
 * @param {ActionParam.PrimitiveType<"double">} hydraulicPressureMpa
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastServiceAt]
 * @param {ActionParam.PrimitiveType<"double">} payloadCapacityKg
 * @param {ActionParam.PrimitiveType<"integer">} serviceIntervalDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface serviceHeavyLiftExoskeleton extends ActionDefinition<serviceHeavyLiftExoskeleton.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'serviceHeavyLiftExoskeleton';
    description: 'Performs mandatory maintenance service on the exoskeleton and resets the service interval counter.';
    displayName: 'Service Heavy-Lift Exoskeleton';
    modifiedEntities: {
      HeavyLiftExoskeleton: {
        created: true;
        modified: false;
      };
    };
    parameters: serviceHeavyLiftExoskeleton.ParamsDefinition;
    rid: 'ri.action.service-heavy-lift-exoskeleton';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'service-heavy-lift-exoskeleton';

    signatures: serviceHeavyLiftExoskeleton.Signatures;
  };
  apiName: 'serviceHeavyLiftExoskeleton';
  type: 'action';
  unsanitizedApiName: 'service-heavy-lift-exoskeleton';
  osdkMetadata: typeof $osdkMetadata;
}

export const serviceHeavyLiftExoskeleton: serviceHeavyLiftExoskeleton = {
  apiName: 'serviceHeavyLiftExoskeleton',
  type: 'action',
  unsanitizedApiName: 'service-heavy-lift-exoskeleton',
  osdkMetadata: $osdkMetadata,
};
