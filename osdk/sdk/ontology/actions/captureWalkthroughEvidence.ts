import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureWalkthroughEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceRating: {
      displayName: 'ComplianceRating';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coverageArea: {
      displayName: 'CoverageArea';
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
    evidenceCaptured: {
      displayName: 'EvidenceCaptured';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    walkthroughDate: {
      displayName: 'WalkthroughDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Records photographic or sensor evidence captured during a safety walkthrough, linking findings to the walkthrough record.
   */
  export interface Params {
    readonly complianceRating?: ActionParam.PrimitiveType<'string'> | null;

    readonly coverageArea: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceCaptured?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walkthroughDate: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records photographic or sensor evidence captured during a safety walkthrough, linking findings to the walkthrough record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureWalkthroughEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureWalkthroughEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records photographic or sensor evidence captured during a safety walkthrough, linking findings to the walkthrough record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [complianceRating]
 * @param {ActionParam.PrimitiveType<"string">} coverageArea
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [evidenceCaptured]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} findingsCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} walkthroughDate
 */
export interface captureWalkthroughEvidence extends ActionDefinition<captureWalkthroughEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureWalkthroughEvidence';
    description: 'Records photographic or sensor evidence captured during a safety walkthrough, linking findings to the walkthrough record.';
    displayName: 'Capture Walkthrough Evidence';
    modifiedEntities: {
      SafetyWalkthrough: {
        created: true;
        modified: false;
      };
    };
    parameters: captureWalkthroughEvidence.ParamsDefinition;
    rid: 'ri.action.capture-walkthrough-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-walkthrough-evidence';

    signatures: captureWalkthroughEvidence.Signatures;
  };
  apiName: 'captureWalkthroughEvidence';
  type: 'action';
  unsanitizedApiName: 'capture-walkthrough-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureWalkthroughEvidence: captureWalkthroughEvidence = {
  apiName: 'captureWalkthroughEvidence',
  type: 'action',
  unsanitizedApiName: 'capture-walkthrough-evidence',
  osdkMetadata: $osdkMetadata,
};
