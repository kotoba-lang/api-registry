import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace cutRegistryRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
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
    releaseDate: {
      displayName: 'ReleaseDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releaseNotes: {
      displayName: 'ReleaseNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    releaseVersion: {
      displayName: 'ReleaseVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalEntries: {
      displayName: 'TotalEntries';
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
    verifiedEntries: {
      displayName: 'VerifiedEntries';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Create a new versioned release of the registry, snapshotting all current catalog entries, categories, and verification states into an immutable release artifact.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly releaseDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly releaseNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly releaseVersion: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalEntries: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedEntries?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new versioned release of the registry, snapshotting all current catalog entries, categories, and verification states into an immutable release artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: cutRegistryRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<cutRegistryRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new versioned release of the registry, snapshotting all current catalog entries, categories, and verification states into an immutable release artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} releaseDate
 * @param {ActionParam.PrimitiveType<"string">} [releaseNotes]
 * @param {ActionParam.PrimitiveType<"string">} releaseVersion
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} totalEntries
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [verifiedEntries]
 */
export interface cutRegistryRelease extends ActionDefinition<cutRegistryRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'cutRegistryRelease';
    description: 'Create a new versioned release of the registry, snapshotting all current catalog entries, categories, and verification states into an immutable release artifact.';
    displayName: 'Cut Registry Release';
    modifiedEntities: {
      RegistryRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: cutRegistryRelease.ParamsDefinition;
    rid: 'ri.action.cut-registry-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cut-registry-release';

    signatures: cutRegistryRelease.Signatures;
  };
  apiName: 'cutRegistryRelease';
  type: 'action';
  unsanitizedApiName: 'cut-registry-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const cutRegistryRelease: cutRegistryRelease = {
  apiName: 'cutRegistryRelease',
  type: 'action',
  unsanitizedApiName: 'cut-registry-release',
  osdkMetadata: $osdkMetadata,
};
