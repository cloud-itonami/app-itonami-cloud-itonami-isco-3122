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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3122 under ADR-2608130100 and ADR-0093.",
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

export const objProductionEquipment = defineObject({
  apiName: "ProductionEquipment",
  displayName: "Production Equipment",
  pluralDisplayName: "Production Equipments",
  description: "A piece of manufacturing equipment on the shop floor monitored by the floor-monitoring robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentTag: str(),
    lineZone: str(),
    operationalStatus: str(),
    lastInspectionTimestamp: ts(),
    safetyHoldActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyWalkthrough = defineObject({
  apiName: "SafetyWalkthrough",
  displayName: "Safety Walkthrough",
  pluralDisplayName: "Safety Walkthroughs",
  description: "A captured safety walkthrough event performed by the floor-monitoring robot, producing evidence for regulatory and internal compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    walkthroughDate: ts(),
    coverageArea: str(),
    findingsCount: int(),
    evidenceCaptured: bool(),
    complianceRating: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupervisionActor = defineObject({
  apiName: "SupervisionActor",
  displayName: "Supervision Actor",
  pluralDisplayName: "Supervision Actors",
  description: "The actor entity that proposes actions on the shop floor under governor gating, representing the independent supervisor's autonomous agent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorIdentity: str(),
    governorProfile: str(),
    actionProposalCount: int(),
    governanceApprovalRate: dbl(),
    activeSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturingGovernor = defineObject({
  apiName: "ManufacturingGovernor",
  displayName: "Manufacturing Supervision Governor",
  pluralDisplayName: "Manufacturing Supervision Governors",
  description: "The independent governor that gates high-risk and safety-critical actions proposed by the supervision actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorLevel: str(),
    gatePolicyVersion: str(),
    totalGateDecisions: int(),
    escalationThreshold: dbl(),
    lastPolicyUpdate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityControlFinding = defineObject({
  apiName: "QualityControlFinding",
  displayName: "Quality Control Finding",
  pluralDisplayName: "Quality Control Findings",
  description: "A quality-control issue detected during robot inspection or walkthrough, requiring resolution under governor oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingSeverity: str(),
    detectedBy: str(),
    resolutionStatus: str(),
    resolutionTimestamp: ts(),
    governorOverrideRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a governance decision, action execution, or evidence capture event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorRef: str(),
    governorDecision: str(),
    ledgerHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEquipmentInspectedBy = defineLink({
  apiName: "equipmentInspectedBy",
  one: {
    object: objProductionEquipment,
    metadata: {
      apiName: "walkthroughRecords",
      displayName: "walkthroughRecords",
      pluralDisplayName: "walkthroughRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyWalkthrough,
    metadata: {
      apiName: "inspectedEquipment",
      displayName: "inspectedEquipment",
      pluralDisplayName: "inspectedEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProposesToGovernor = defineLink({
  apiName: "actorProposesToGovernor",
  one: {
    object: objSupervisionActor,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingGovernor,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFindingDetectedOnEquipment = defineLink({
  apiName: "findingDetectedOnEquipment",
  one: {
    object: objQualityControlFinding,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionEquipment,
    metadata: {
      apiName: "sourceEquipment",
      displayName: "sourceEquipment",
      pluralDisplayName: "sourceEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionLogged = defineLink({
  apiName: "governorDecisionLogged",
  one: {
    object: objManufacturingGovernor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingEntity",
      displayName: "governingEntity",
      pluralDisplayName: "governingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorActionAudited = defineLink({
  apiName: "actorActionAudited",
  one: {
    object: objSupervisionActor,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "actingActor",
      displayName: "actingActor",
      pluralDisplayName: "actingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeEquipmentInspection = defineCreateObjectAction({
  objectType: objSupervisionActor,
  apiName: "propose-equipment-inspection",
  displayName: "Propose Equipment Inspection",
  description: "The floor-monitoring robot proposes an equipment-status inspection action, which is then gated by the Manufacturing Supervision Governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorIdentity: reqStr(),
    governorProfile: reqStr(),
    actionProposalCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateSafetyCriticalAction = defineCreateObjectAction({
  objectType: objManufacturingGovernor,
  apiName: "gate-safety-critical-action",
  displayName: "Gate Safety-Critical Action",
  description: "The governor reviews and gates a high-risk or safety-critical action such as clearing a safety hold or overriding a quality-control failure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorLevel: reqStr(),
    gatePolicyVersion: reqStr(),
    totalGateDecisions: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureWalkthroughEvidence = defineCreateObjectAction({
  objectType: objSafetyWalkthrough,
  apiName: "capture-walkthrough-evidence",
  displayName: "Capture Walkthrough Evidence",
  description: "Records photographic or sensor evidence captured during a safety walkthrough, linking findings to the walkthrough record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    walkthroughDate: reqTs(),
    coverageArea: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateQualityFinding = defineCreateObjectAction({
  objectType: objQualityControlFinding,
  apiName: "escalate-quality-finding",
  displayName: "Escalate Quality Finding",
  description: "Escalates a quality-control finding to the governor when the resolution requires a safety-critical override or exceeds the actor's authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    findingSeverity: reqStr(),
    detectedBy: reqStr(),
    resolutionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger recording a governance decision, action execution, or evidence capture event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
