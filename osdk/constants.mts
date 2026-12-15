export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6113" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-611-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nurseryhorticulturesitecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6113" as const;
export const ONTOLOGY_DISPLAY_NAME = "Nursery & Horticultural Site Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 6113 nursery scheduling, crew task management, and supply coordination across horticultural sites." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nursery-horticulture-site-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NurserySite": "siteId",
  "CrewMember": "crewId",
  "GrowingTask": "taskId",
  "SupplyOrder": "orderId",
  "GovernorDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "GrowingTask",
    "primaryKey": "taskId"
  },
  "create-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "complete-growing-task": {
    "objectType": "GrowingTask",
    "primaryKey": "taskId"
  },
  "register-new-crew-member": {
    "objectType": "CrewMember",
    "primaryKey": "crewId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
