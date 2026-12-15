import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateQualityFinding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedBy: {
      displayName: 'DetectedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    findingSeverity: {
      displayName: 'FindingSeverity';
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
    governorOverrideRequired: {
      displayName: 'GovernorOverrideRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolutionStatus: {
      displayName: 'ResolutionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolutionTimestamp: {
      displayName: 'ResolutionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Escalates a quality-control finding to the governor when the resolution requires a safety-critical override or exceeds the actor's authority.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedBy: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingSeverity: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorOverrideRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionStatus: ActionParam.PrimitiveType<'string'>;

    readonly resolutionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a quality-control finding to the governor when the resolution requires a safety-critical override or exceeds the actor's authority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateQualityFinding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateQualityFinding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a quality-control finding to the governor when the resolution requires a safety-critical override or exceeds the actor's authority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} detectedBy
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingSeverity
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorOverrideRequired]
 * @param {ActionParam.PrimitiveType<"string">} resolutionStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateQualityFinding extends ActionDefinition<escalateQualityFinding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateQualityFinding';
    description: "Escalates a quality-control finding to the governor when the resolution requires a safety-critical override or exceeds the actor's authority.";
    displayName: 'Escalate Quality Finding';
    modifiedEntities: {
      QualityControlFinding: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateQualityFinding.ParamsDefinition;
    rid: 'ri.action.escalate-quality-finding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-quality-finding';

    signatures: escalateQualityFinding.Signatures;
  };
  apiName: 'escalateQualityFinding';
  type: 'action';
  unsanitizedApiName: 'escalate-quality-finding';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateQualityFinding: escalateQualityFinding = {
  apiName: 'escalateQualityFinding',
  type: 'action',
  unsanitizedApiName: 'escalate-quality-finding',
  osdkMetadata: $osdkMetadata,
};
