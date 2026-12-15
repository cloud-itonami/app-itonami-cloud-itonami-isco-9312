import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateSitePrepRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevel: {
      displayName: 'BatteryLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lastCalibration: {
      displayName: 'LastCalibration';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operational: {
      displayName: 'Operational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotModel: {
      displayName: 'RobotModel';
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
   * Triggers a sensor calibration cycle on the site-prep robot and updates the lastCalibration timestamp.
   */
  export interface Params {
    readonly batteryLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCalibration: ActionParam.PrimitiveType<'timestamp'>;

    readonly operational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a sensor calibration cycle on the site-prep robot and updates the lastCalibration timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateSitePrepRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateSitePrepRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a sensor calibration cycle on the site-prep robot and updates the lastCalibration timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} batteryLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibration
 * @param {ActionParam.PrimitiveType<"boolean">} [operational]
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateSitePrepRobot extends ActionDefinition<calibrateSitePrepRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateSitePrepRobot';
    description: 'Triggers a sensor calibration cycle on the site-prep robot and updates the lastCalibration timestamp.';
    displayName: 'Calibrate Site-Prep Robot';
    modifiedEntities: {
      SitePrepRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateSitePrepRobot.ParamsDefinition;
    rid: 'ri.action.calibrate-site-prep-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-site-prep-robot';

    signatures: calibrateSitePrepRobot.Signatures;
  };
  apiName: 'calibrateSitePrepRobot';
  type: 'action';
  unsanitizedApiName: 'calibrate-site-prep-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateSitePrepRobot: calibrateSitePrepRobot = {
  apiName: 'calibrateSitePrepRobot',
  type: 'action',
  unsanitizedApiName: 'calibrate-site-prep-robot',
  osdkMetadata: $osdkMetadata,
};
