export const REPO_FULL_NAME = "kotoba-lang/api-registry" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-api-registry-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.apiregistrycatalog" as const;
export const ONTOLOGY_API_NAME = "kotobaLangApiRegistry" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba API Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "A curated discovery ontology for API contracts, protocols, and implementations owned by kotoba-lang, tracking immutable owner-repository commits, maturity levels, and verification states across a cata" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "apiRegistryCatalogToRepositoryAnchor",
    "fromObject": "ApiActorEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "apiRegistryCatalogToCanonicalParent",
    "fromObject": "ApiActorEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/api-registry-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ApiActorEntry": "entityId",
  "ApiContract": "entityId",
  "VerificationState": "entityId",
  "OwnerRepository": "entityId",
  "CatalogCategory": "entityId",
  "RegistryRelease": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-api-actor": {
    "objectType": "ApiActorEntry",
    "primaryKey": "entityId"
  },
  "update-verification-state": {
    "objectType": "VerificationState",
    "primaryKey": "entityId"
  },
  "promote-maturity-level": {
    "objectType": "ApiActorEntry",
    "primaryKey": "entityId"
  },
  "sync-owner-repository": {
    "objectType": "OwnerRepository",
    "primaryKey": "entityId"
  },
  "cut-registry-release": {
    "objectType": "RegistryRelease",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
