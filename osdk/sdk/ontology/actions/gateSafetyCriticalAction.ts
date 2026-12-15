import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gateSafetyCriticalAction {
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
    escalationThreshold: {
      displayName: 'EscalationThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gatePolicyVersion: {
      displayName: 'GatePolicyVersion';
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
    governorLevel: {
      displayName: 'GovernorLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastPolicyUpdate: {
      displayName: 'LastPolicyUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalGateDecisions: {
      displayName: 'TotalGateDecisions';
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
   * The governor reviews and gates a high-risk or safety-critical action such as clearing a safety hold or overriding a quality-control failure.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gatePolicyVersion: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorLevel: ActionParam.PrimitiveType<'string'>;

    readonly lastPolicyUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalGateDecisions: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * The governor reviews and gates a high-risk or safety-critical action such as clearing a safety hold or overriding a quality-control failure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gateSafetyCriticalAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gateSafetyCriticalAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The governor reviews and gates a high-risk or safety-critical action such as clearing a safety hold or overriding a quality-control failure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [escalationThreshold]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gatePolicyVersion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPolicyUpdate]
 * @param {ActionParam.PrimitiveType<"integer">} totalGateDecisions
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gateSafetyCriticalAction extends ActionDefinition<gateSafetyCriticalAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gateSafetyCriticalAction';
    description: 'The governor reviews and gates a high-risk or safety-critical action such as clearing a safety hold or overriding a quality-control failure.';
    displayName: 'Gate Safety-Critical Action';
    modifiedEntities: {
      ManufacturingGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: gateSafetyCriticalAction.ParamsDefinition;
    rid: 'ri.action.gate-safety-critical-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'gate-safety-critical-action';

    signatures: gateSafetyCriticalAction.Signatures;
  };
  apiName: 'gateSafetyCriticalAction';
  type: 'action';
  unsanitizedApiName: 'gate-safety-critical-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const gateSafetyCriticalAction: gateSafetyCriticalAction = {
  apiName: 'gateSafetyCriticalAction',
  type: 'action',
  unsanitizedApiName: 'gate-safety-critical-action',
  osdkMetadata: $osdkMetadata,
};
