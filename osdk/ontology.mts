import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objApiActorEntry = defineObject({
  apiName: "ApiActorEntry",
  displayName: "API Actor Entry",
  pluralDisplayName: "API Actor Entrys",
  description: "A catalog entry representing a single API actor (e.g., aws, stripe, binance) with its contract metadata, maturity classification, and immutable owner-repository commit reference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorDomain: str(),
    maturityLevel: str(),
    immutableCommitSha: str(),
    fileSha256: str(),
    openApiServersUrl: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApiContract = defineObject({
  apiName: "ApiContract",
  displayName: "API Contract",
  pluralDisplayName: "API Contracts",
  description: "A formal contract definition describing the interface, operations, and data schemas of an API actor, linked to its source repository and versioned artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractName: str(),
    contractVersion: str(),
    specFormat: str(),
    operationCount: int(),
    schemaCount: int(),
    isBreakingChange: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationState = defineObject({
  apiName: "VerificationState",
  displayName: "Verification State",
  pluralDisplayName: "Verification States",
  description: "Tracks the verification status of an API actor entry, including endpoint reachability checks, contract validation, and owner-repository integrity confirmation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationStatus: str(),
    endpointReachable: bool(),
    contractValid: bool(),
    ownerRepoIntegrity: bool(),
    lastVerifiedAt: ts(),
    verificationNotes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnerRepository = defineObject({
  apiName: "OwnerRepository",
  displayName: "Owner Repository",
  pluralDisplayName: "Owner Repositorys",
  description: "Represents the upstream source-of-truth repository that owns an API actor's implementation, with its commit history, maintainers, and governance policies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoUrl: str(),
    repoName: str(),
    maintainerOrg: str(),
    licenseType: str(),
    commitCount: int(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogCategory = defineObject({
  apiName: "CatalogCategory",
  displayName: "Catalog Category",
  pluralDisplayName: "Catalog Categorys",
  description: "A classification category used to organize API actors within the registry, such as cloud infrastructure, financial services, or aviation data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryName: str(),
    categorySlug: str(),
    description: str(),
    entryCount: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryRelease = defineObject({
  apiName: "RegistryRelease",
  displayName: "Registry Release",
  pluralDisplayName: "Registry Releases",
  description: "A versioned release of the kotoba-lang API registry, capturing the state of all catalog entries, categories, and verification states at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseVersion: str(),
    releaseDate: ts(),
    totalEntries: int(),
    verifiedEntries: int(),
    releaseNotes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasApiContract = defineLink({
  apiName: "hasApiContract",
  one: {
    object: objApiActorEntry,
    metadata: {
      apiName: "apiContracts",
      displayName: "apiContracts",
      pluralDisplayName: "apiContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiContract,
    metadata: {
      apiName: "actorEntry",
      displayName: "actorEntry",
      pluralDisplayName: "actorEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasVerificationState = defineLink({
  apiName: "hasVerificationState",
  one: {
    object: objApiActorEntry,
    metadata: {
      apiName: "verificationStates",
      displayName: "verificationStates",
      pluralDisplayName: "verificationStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationState,
    metadata: {
      apiName: "actorEntry",
      displayName: "actorEntry",
      pluralDisplayName: "actorEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnedByRepository = defineLink({
  apiName: "ownedByRepository",
  one: {
    object: objApiActorEntry,
    metadata: {
      apiName: "ownerRepositories",
      displayName: "ownerRepositories",
      pluralDisplayName: "ownerRepositories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOwnerRepository,
    metadata: {
      apiName: "actorEntries",
      displayName: "actorEntries",
      pluralDisplayName: "actorEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassifiedUnder = defineLink({
  apiName: "classifiedUnder",
  one: {
    object: objApiActorEntry,
    metadata: {
      apiName: "categories",
      displayName: "categories",
      pluralDisplayName: "categories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogCategory,
    metadata: {
      apiName: "actorEntries",
      displayName: "actorEntries",
      pluralDisplayName: "actorEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsEntry = defineLink({
  apiName: "containsEntry",
  one: {
    object: objRegistryRelease,
    metadata: {
      apiName: "releaseEntries",
      displayName: "releaseEntries",
      pluralDisplayName: "releaseEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiActorEntry,
    metadata: {
      apiName: "registryRelease",
      displayName: "registryRelease",
      pluralDisplayName: "registryRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "apiRegistryCatalogToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "apiRegistryCatalogGovernedRecords",
      displayName: "apiRegistryCatalogGovernedRecords",
      pluralDisplayName: "apiRegistryCatalogGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiActorEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "apiRegistryCatalogToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "apiRegistryCatalogDomainItems",
      displayName: "apiRegistryCatalogDomainItems",
      pluralDisplayName: "apiRegistryCatalogDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiActorEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterApiActor = defineCreateObjectAction({
  objectType: objApiActorEntry,
  apiName: "register-api-actor",
  displayName: "Register API Actor",
  description: "Create a new API actor entry in the registry with initial metadata, maturity classification, and immutable commit reference from the owner repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorDomain: reqStr(),
    maturityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateVerificationState = defineCreateObjectAction({
  objectType: objVerificationState,
  apiName: "update-verification-state",
  displayName: "Update Verification State",
  description: "Run or update the verification check for an API actor entry, recording endpoint reachability, contract validity, and owner-repository integrity results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationStatus: reqStr(),
    endpointReachable: reqBool(),
    contractValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteMaturityLevel = defineCreateObjectAction({
  objectType: objApiActorEntry,
  apiName: "promote-maturity-level",
  displayName: "Promote Maturity Level",
  description: "Advance the maturity classification of an API actor entry (e.g., from experimental to beta or stable) based on verification history and usage signals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorDomain: reqStr(),
    maturityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncOwnerRepository = defineCreateObjectAction({
  objectType: objOwnerRepository,
  apiName: "sync-owner-repository",
  displayName: "Sync Owner Repository",
  description: "Synchronize the registry's view of an owner repository, updating commit counts, latest commit SHA, and detecting any new releases or breaking changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repoUrl: reqStr(),
    repoName: reqStr(),
    maintainerOrg: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCutRegistryRelease = defineCreateObjectAction({
  objectType: objRegistryRelease,
  apiName: "cut-registry-release",
  displayName: "Cut Registry Release",
  description: "Create a new versioned release of the registry, snapshotting all current catalog entries, categories, and verification states into an immutable release artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseVersion: reqStr(),
    releaseDate: reqTs(),
    totalEntries: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
