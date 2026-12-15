export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3122" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-312-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.manufacturingsupervisionisco3122" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3122" as const;
export const ONTOLOGY_DISPLAY_NAME = "Manufacturing Supervision Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent manufacturing supervisor practice where a floor-monitoring robot performs equipment-status checks and safety-walkthrough evidence capture under a governor-gated ac" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/manufacturing-supervision-isco-3122-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionEquipment": "entityId",
  "SafetyWalkthrough": "entityId",
  "SupervisionActor": "entityId",
  "ManufacturingGovernor": "entityId",
  "QualityControlFinding": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-equipment-inspection": {
    "objectType": "SupervisionActor",
    "primaryKey": "entityId"
  },
  "gate-safety-critical-action": {
    "objectType": "ManufacturingGovernor",
    "primaryKey": "entityId"
  },
  "capture-walkthrough-evidence": {
    "objectType": "SafetyWalkthrough",
    "primaryKey": "entityId"
  },
  "escalate-quality-finding": {
    "objectType": "QualityControlFinding",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
