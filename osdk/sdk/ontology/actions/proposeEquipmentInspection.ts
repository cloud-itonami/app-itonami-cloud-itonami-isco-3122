import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeEquipmentInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionProposalCount: {
      displayName: 'ActionProposalCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    activeSince: {
      displayName: 'ActiveSince';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    actorIdentity: {
      displayName: 'ActorIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceApprovalRate: {
      displayName: 'GovernanceApprovalRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorProfile: {
      displayName: 'GovernorProfile';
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
   * The floor-monitoring robot proposes an equipment-status inspection action, which is then gated by the Manufacturing Supervision Governor.
   */
  export interface Params {
    readonly actionProposalCount: ActionParam.PrimitiveType<'integer'>;

    readonly activeSince?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly actorIdentity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceApprovalRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorProfile: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * The floor-monitoring robot proposes an equipment-status inspection action, which is then gated by the Manufacturing Supervision Governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeEquipmentInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeEquipmentInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The floor-monitoring robot proposes an equipment-status inspection action, which is then gated by the Manufacturing Supervision Governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} actionProposalCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeSince]
 * @param {ActionParam.PrimitiveType<"string">} actorIdentity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [governanceApprovalRate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorProfile
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeEquipmentInspection extends ActionDefinition<proposeEquipmentInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeEquipmentInspection';
    description: 'The floor-monitoring robot proposes an equipment-status inspection action, which is then gated by the Manufacturing Supervision Governor.';
    displayName: 'Propose Equipment Inspection';
    modifiedEntities: {
      SupervisionActor: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeEquipmentInspection.ParamsDefinition;
    rid: 'ri.action.propose-equipment-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-equipment-inspection';

    signatures: proposeEquipmentInspection.Signatures;
  };
  apiName: 'proposeEquipmentInspection';
  type: 'action';
  unsanitizedApiName: 'propose-equipment-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeEquipmentInspection: proposeEquipmentInspection = {
  apiName: 'proposeEquipmentInspection',
  type: 'action',
  unsanitizedApiName: 'propose-equipment-inspection',
  osdkMetadata: $osdkMetadata,
};
