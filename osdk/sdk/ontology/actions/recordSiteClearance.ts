import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSiteClearance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaSquareMeters: {
      displayName: 'AreaSquareMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    clearedAt: {
      displayName: 'ClearedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    obstructionsRemoved: {
      displayName: 'ObstructionsRemoved';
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
    zoneId: {
      displayName: 'ZoneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a completed site clearing operation including zone, area, and obstruction data.
   */
  export interface Params {
    readonly areaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly clearedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly obstructionsRemoved: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a completed site clearing operation including zone, area, and obstruction data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSiteClearance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSiteClearance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a completed site clearing operation including zone, area, and obstruction data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaSquareMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [clearedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} obstructionsRemoved
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zoneId
 */
export interface recordSiteClearance extends ActionDefinition<recordSiteClearance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSiteClearance';
    description: 'Logs a completed site clearing operation including zone, area, and obstruction data.';
    displayName: 'Record Site Clearance';
    modifiedEntities: {
      SiteClearanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSiteClearance.ParamsDefinition;
    rid: 'ri.action.record-site-clearance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-site-clearance';

    signatures: recordSiteClearance.Signatures;
  };
  apiName: 'recordSiteClearance';
  type: 'action';
  unsanitizedApiName: 'record-site-clearance';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSiteClearance: recordSiteClearance = {
  apiName: 'recordSiteClearance',
  type: 'action',
  unsanitizedApiName: 'record-site-clearance',
  osdkMetadata: $osdkMetadata,
};
