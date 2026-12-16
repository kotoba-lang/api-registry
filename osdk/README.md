<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/api-registry — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-api-registry-v1`
- **Display Name**: Kotoba API Registry Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `apiRegistryCatalogToRepositoryAnchor` -> `gov.RepositoryAnchor`, `apiRegistryCatalogToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ApiActorEntry` (PK: `entityId`) — A catalog entry representing a single API actor (e.g., aws, stripe, binance) with its contract metadata, maturity classification, and immutable owner-repository commit reference.
- `ApiContract` (PK: `entityId`) — A formal contract definition describing the interface, operations, and data schemas of an API actor, linked to its source repository and versioned artifacts.
- `VerificationState` (PK: `entityId`) — Tracks the verification status of an API actor entry, including endpoint reachability checks, contract validation, and owner-repository integrity confirmation.
- `OwnerRepository` (PK: `entityId`) — Represents the upstream source-of-truth repository that owns an API actor's implementation, with its commit history, maintainers, and governance policies.
- `CatalogCategory` (PK: `entityId`) — A classification category used to organize API actors within the registry, such as cloud infrastructure, financial services, or aviation data.
- `RegistryRelease` (PK: `entityId`) — A versioned release of the kotoba-lang API registry, capturing the state of all catalog entries, categories, and verification states at a point in time.
