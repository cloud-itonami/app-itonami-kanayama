<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kanayama — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kanayama-v1`
- **Display Name**: Kanayama Circular Metallurgy Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kanayamaCircularMetallurgyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kanayamaCircularMetallurgyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IntakeRecord` (PK: `entityId`) — Tracks a UBC bale or scrap lot entering the recycling mill for quality assessment and alloy classification.
- `MeltingAttestation` (PK: `entityId`) — Attestation record for a furnace melt run, documenting temperature, hold time, and alloy composition verification.
- `DcCastingAttestation` (PK: `entityId`) — Attestation for a direct-chill casting run, recording coil geometry, cooling rate, and surface quality.
- `RollingAttestation` (PK: `entityId`) — Attestation for a hot or cold rolling pass, documenting reduction ratio, exit thickness, and mechanical properties.
- `AirEmissionsAuditRecord` (PK: `entityId`) — Audit record capturing stack emissions data, dioxin/furan levels, and regulatory compliance status for a production period.
- `SilenRecyclingReview` (PK: `entityId`) — Review record for silicon recovery from dross, tracking recovery yield and purity assessment.
