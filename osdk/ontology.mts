import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9312 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual worker registered with the civil labour crew, holding ISCO-08 9312 occupational classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    iscoCode: str(),
    certificationLevel: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSitePrepRobot = defineObject({
  apiName: "SitePrepRobot",
  displayName: "Site-Prep Robot",
  pluralDisplayName: "Site-Prep Robots",
  description: "An autonomous or teleoperated robot unit responsible for site clearing and material staging.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotModel: str(),
    batteryLevel: dbl(),
    lastCalibration: ts(),
    operational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHeavyLiftExoskeleton = defineObject({
  apiName: "HeavyLiftExoskeleton",
  displayName: "Heavy-Lift Exoskeleton",
  pluralDisplayName: "Heavy-Lift Exoskeletons",
  description: "A wearable exoskeleton unit assisting workers with heavy material handling on site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    payloadCapacityKg: dbl(),
    hydraulicPressureMpa: dbl(),
    serviceIntervalDays: int(),
    lastServiceAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyInspection = defineObject({
  apiName: "SafetyInspection",
  displayName: "Safety Inspection",
  pluralDisplayName: "Safety Inspections",
  description: "A recorded safety inspection event on the construction site, capturing compliance and hazard findings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionType: str(),
    findingsCount: int(),
    hazardSeverity: str(),
    conductedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A gating decision issued by the Civil Labour Governor, approving or blocking a proposed action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionProposalId: str(),
    decisionOutcome: str(),
    riskTier: str(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteClearanceRecord = defineObject({
  apiName: "SiteClearanceRecord",
  displayName: "Site Clearance Record",
  pluralDisplayName: "Site Clearance Records",
  description: "A record of site clearing operations performed by the site-prep robot, including terrain and obstruction data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneId: str(),
    areaSquareMeters: dbl(),
    obstructionsRemoved: int(),
    clearedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewMemberAssignedToRobot = defineLink({
  apiName: "crewMemberAssignedToRobot",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "assignedRobots",
      displayName: "assignedRobots",
      pluralDisplayName: "assignedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSitePrepRobot,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewMemberUsesExoskeleton = defineLink({
  apiName: "crewMemberUsesExoskeleton",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "usedExoskeletons",
      displayName: "usedExoskeletons",
      pluralDisplayName: "usedExoskeletons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHeavyLiftExoskeleton,
    metadata: {
      apiName: "usingCrewMembers",
      displayName: "usingCrewMembers",
      pluralDisplayName: "usingCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyInspectionCoversSite = defineLink({
  apiName: "safetyInspectionCoversSite",
  one: {
    object: objSafetyInspection,
    metadata: {
      apiName: "coveredClearanceRecords",
      displayName: "coveredClearanceRecords",
      pluralDisplayName: "coveredClearanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteClearanceRecord,
    metadata: {
      apiName: "coveringInspection",
      displayName: "coveringInspection",
      pluralDisplayName: "coveringInspection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGatesAction = defineLink({
  apiName: "governorDecisionGatesAction",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "gatedInspections",
      displayName: "gatedInspections",
      pluralDisplayName: "gatedInspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyInspection,
    metadata: {
      apiName: "gatingDecision",
      displayName: "gatingDecision",
      pluralDisplayName: "gatingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSitePrepRobotProducesClearance = defineLink({
  apiName: "sitePrepRobotProducesClearance",
  one: {
    object: objSitePrepRobot,
    metadata: {
      apiName: "producedClearanceRecords",
      displayName: "producedClearanceRecords",
      pluralDisplayName: "producedClearanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteClearanceRecord,
    metadata: {
      apiName: "producingRobot",
      displayName: "producingRobot",
      pluralDisplayName: "producingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCrewMember = defineCreateObjectAction({
  objectType: objCrewMember,
  apiName: "register-crew-member",
  displayName: "Register Crew Member",
  description: "Registers a new worker into the civil labour crew with ISCO-08 9312 classification and initial certification level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
    iscoCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateSitePrepRobot = defineCreateObjectAction({
  objectType: objSitePrepRobot,
  apiName: "calibrate-site-prep-robot",
  displayName: "Calibrate Site-Prep Robot",
  description: "Triggers a sensor calibration cycle on the site-prep robot and updates the lastCalibration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotModel: reqStr(),
    batteryLevel: reqDbl(),
    lastCalibration: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyInspection = defineCreateObjectAction({
  objectType: objSafetyInspection,
  apiName: "log-safety-inspection",
  displayName: "Log Safety Inspection",
  description: "Records a new safety inspection event with findings, hazard severity, and inspection type.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionType: reqStr(),
    findingsCount: reqInt(),
    hazardSeverity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "issue-governor-decision",
  displayName: "Issue Governor Decision",
  description: "Issues a gating decision (approved, blocked, or escalated) for a proposed action proposal based on risk tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionProposalId: reqStr(),
    decisionOutcome: reqStr(),
    riskTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionServiceHeavyLiftExoskeleton = defineCreateObjectAction({
  objectType: objHeavyLiftExoskeleton,
  apiName: "service-heavy-lift-exoskeleton",
  displayName: "Service Heavy-Lift Exoskeleton",
  description: "Performs mandatory maintenance service on the exoskeleton and resets the service interval counter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    payloadCapacityKg: reqDbl(),
    hydraulicPressureMpa: reqDbl(),
    serviceIntervalDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSiteClearance = defineCreateObjectAction({
  objectType: objSiteClearanceRecord,
  apiName: "record-site-clearance",
  displayName: "Record Site Clearance",
  description: "Logs a completed site clearing operation including zone, area, and obstruction data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneId: reqStr(),
    areaSquareMeters: reqDbl(),
    obstructionsRemoved: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
