import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSafetyInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conductedAt: {
      displayName: 'ConductedAt';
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
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardSeverity: {
      displayName: 'HazardSeverity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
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
   * Records a new safety inspection event with findings, hazard severity, and inspection type.
   */
  export interface Params {
    readonly conductedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardSeverity: ActionParam.PrimitiveType<'string'>;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new safety inspection event with findings, hazard severity, and inspection type.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSafetyInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSafetyInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new safety inspection event with findings, hazard severity, and inspection type.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [conductedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} findingsCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardSeverity
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSafetyInspection extends ActionDefinition<logSafetyInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSafetyInspection';
    description: 'Records a new safety inspection event with findings, hazard severity, and inspection type.';
    displayName: 'Log Safety Inspection';
    modifiedEntities: {
      SafetyInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: logSafetyInspection.ParamsDefinition;
    rid: 'ri.action.log-safety-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-safety-inspection';

    signatures: logSafetyInspection.Signatures;
  };
  apiName: 'logSafetyInspection';
  type: 'action';
  unsanitizedApiName: 'log-safety-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSafetyInspection: logSafetyInspection = {
  apiName: 'logSafetyInspection',
  type: 'action',
  unsanitizedApiName: 'log-safety-inspection',
  osdkMetadata: $osdkMetadata,
};
