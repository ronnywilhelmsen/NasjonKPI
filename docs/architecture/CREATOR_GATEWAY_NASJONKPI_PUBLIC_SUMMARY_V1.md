# Creator Gateway NasjonKPI Public Summary v1

NasjonKPI owns the NasjonKPI public summary artifact. Creator may validate the checked-in public artifact by explicit path, but it must not import NasjonKPI source memory or read NasjonKPI runtime state.

## Boundary

- Source of truth: NasjonKPI repository.
- Projection surface: thewilhelmsen.com, through Creator output only.
- Summary kind: `domain_owned_public_summary`.
- Public projection is allowed only for the redacted public-safe summary artifact.

## Public Safety

The artifact excludes real citizen data, private national data, non-synthetic national source data, runtime DBs, browser captures, secrets, write tools, MCP runtime dependencies, and Chrome Extension runtime dependencies.

The only public-safe summary fields are:

- `project_identity`
- `public_kpi_catalog`
- `synthetic_public_status`
- `validation_command`
- `recommended_next_step`

## Validation

Run:

```bash
python scripts/creator_gateway_nasjonkpi_public_summary.py
```

The validator reads only `data/public/creator-gateway/nasjonkpi-public-summary.v1.json`, checks the schema-level invariants, and produces deterministic output. It performs no network calls, no runtime DB reads, and no writes.
