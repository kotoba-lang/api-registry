import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerApiActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorDomain: {
      displayName: 'ActorDomain';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    fileSha256: {
      displayName: 'FileSha256';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    immutableCommitSha: {
      displayName: 'ImmutableCommitSha';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    openApiServersUrl: {
      displayName: 'OpenApiServersUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Create a new API actor entry in the registry with initial metadata, maturity classification, and immutable commit reference from the owner repository.
   */
  export interface Params {
    readonly actorDomain: ActionParam.PrimitiveType<'string'>;

    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileSha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly immutableCommitSha?: ActionParam.PrimitiveType<'string'> | null;

    readonly maturityLevel: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly openApiServersUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new API actor entry in the registry with initial metadata, maturity classification, and immutable commit reference from the owner repository.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerApiActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerApiActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new API actor entry in the registry with initial metadata, maturity classification, and immutable commit reference from the owner repository.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorDomain
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fileSha256]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [immutableCommitSha]
 * @param {ActionParam.PrimitiveType<"string">} maturityLevel
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [openApiServersUrl]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerApiActor extends ActionDefinition<registerApiActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerApiActor';
    description: 'Create a new API actor entry in the registry with initial metadata, maturity classification, and immutable commit reference from the owner repository.';
    displayName: 'Register API Actor';
    modifiedEntities: {
      ApiActorEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerApiActor.ParamsDefinition;
    rid: 'ri.action.register-api-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-api-actor';

    signatures: registerApiActor.Signatures;
  };
  apiName: 'registerApiActor';
  type: 'action';
  unsanitizedApiName: 'register-api-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerApiActor: registerApiActor = {
  apiName: 'registerApiActor',
  type: 'action',
  unsanitizedApiName: 'register-api-actor',
  osdkMetadata: $osdkMetadata,
};
