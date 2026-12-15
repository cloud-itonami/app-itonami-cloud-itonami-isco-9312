export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-931-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.civillabourisco9312" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Civil Labour Crew Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent civil engineering labour crew operating heavy-lifting exoskeletons and site-prep robots under ISCO-08 9312." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/civil-labour-isco-9312-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewMember": "entityId",
  "SitePrepRobot": "entityId",
  "HeavyLiftExoskeleton": "entityId",
  "SafetyInspection": "entityId",
  "GovernorDecision": "entityId",
  "SiteClearanceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-crew-member": {
    "objectType": "CrewMember",
    "primaryKey": "entityId"
  },
  "calibrate-site-prep-robot": {
    "objectType": "SitePrepRobot",
    "primaryKey": "entityId"
  },
  "log-safety-inspection": {
    "objectType": "SafetyInspection",
    "primaryKey": "entityId"
  },
  "issue-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "service-heavy-lift-exoskeleton": {
    "objectType": "HeavyLiftExoskeleton",
    "primaryKey": "entityId"
  },
  "record-site-clearance": {
    "objectType": "SiteClearanceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
