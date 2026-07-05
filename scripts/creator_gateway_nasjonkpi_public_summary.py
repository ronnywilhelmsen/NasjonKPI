from __future__ import annotations

import json
from collections.abc import Mapping
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
SUMMARY_PATH = ROOT / "data" / "public" / "creator-gateway" / "nasjonkpi-public-summary.v1.json"

REQUIRED_FIELDS = (
    "summary_version",
    "domain_id",
    "producer",
    "source_repo_url",
    "source_of_truth_owner",
    "summary_kind",
    "classification",
    "public_projection_allowed",
    "source_memory_imported",
    "real_source_data_included",
    "sensitive_data_included",
    "secret_exposure_allowed",
    "write_capability",
    "runtime_calls_allowed",
    "mcp_runtime_dependency",
    "chrome_extension_runtime_dependency",
    "excluded_resources",
    "safe_summary",
    "validation_command",
    "recommended_next_step",
)
ALLOWED_SAFE_SUMMARY_FIELDS = {
    "project_identity",
    "public_kpi_catalog",
    "synthetic_public_status",
    "validation_command",
    "recommended_next_step",
}
REQUIRED_EXCLUDED_RESOURCES = {
    "real citizen data",
    "private national data",
    "non-synthetic national source data",
    "secrets",
    "runtime DBs",
    "browser captures",
    "write tools",
    "MCP runtime dependency",
    "Chrome Extension runtime dependency",
}


class ValidationError(ValueError):
    pass


def require_fields(data: Mapping[str, Any], fields: tuple[str, ...], label: str) -> None:
    missing = [field for field in fields if field not in data]
    if missing:
        raise ValidationError(f"{label} missing required fields: {', '.join(missing)}")


def validate_summary(summary: Mapping[str, Any]) -> None:
    require_fields(summary, REQUIRED_FIELDS, "NasjonKPI public summary")
    expected_values = {
        "summary_version": "v1",
        "domain_id": "nasjonkpi",
        "producer": "NasjonKPI",
        "source_repo_url": "https://github.com/ronnywilhelmsen/NasjonKPI",
        "source_of_truth_owner": "NasjonKPI repository",
        "summary_kind": "domain_owned_public_summary",
        "public_projection_allowed": True,
        "source_memory_imported": False,
        "real_source_data_included": False,
        "sensitive_data_included": False,
        "secret_exposure_allowed": False,
        "write_capability": "none",
        "runtime_calls_allowed": False,
        "mcp_runtime_dependency": False,
        "chrome_extension_runtime_dependency": False,
    }
    for key, expected in expected_values.items():
        if summary[key] != expected:
            raise ValidationError(f"NasjonKPI public summary {key} must be {expected!r}")

    classification = summary["classification"]
    require_fields(
        classification,
        ("public", "private", "sensitive", "secret", "redacted"),
        "NasjonKPI public summary classification",
    )
    if (
        classification["public"] is not True
        or classification["private"] is not False
        or classification["sensitive"] is not False
        or classification["secret"] is not False
        or classification["redacted"] is not True
    ):
        raise ValidationError("NasjonKPI public summary classification must be public redacted only")

    excluded_resources = summary["excluded_resources"]
    if not isinstance(excluded_resources, list):
        raise ValidationError("NasjonKPI public summary excluded_resources must be a list")
    missing_excluded = sorted(REQUIRED_EXCLUDED_RESOURCES - set(excluded_resources))
    if missing_excluded:
        raise ValidationError(
            "NasjonKPI public summary missing excluded resources: "
            + ", ".join(missing_excluded)
        )

    safe_summary = summary["safe_summary"]
    if not isinstance(safe_summary, Mapping):
        raise ValidationError("NasjonKPI public summary safe_summary must be an object")
    require_fields(
        safe_summary,
        tuple(ALLOWED_SAFE_SUMMARY_FIELDS),
        "NasjonKPI public safe summary",
    )
    unsupported = sorted(set(safe_summary) - ALLOWED_SAFE_SUMMARY_FIELDS)
    if unsupported:
        raise ValidationError(
            "NasjonKPI public summary unsupported safe fields: " + ", ".join(unsupported)
        )
    if safe_summary["project_identity"] != "NasjonKPI":
        raise ValidationError("NasjonKPI public summary project identity mismatch")
    if safe_summary["synthetic_public_status"] != "domain_public_summary_contract_published":
        raise ValidationError("NasjonKPI public summary status must remain contract published")
    if not isinstance(safe_summary["public_kpi_catalog"], list) or not safe_summary["public_kpi_catalog"]:
        raise ValidationError("NasjonKPI public summary public_kpi_catalog must be non-empty")


def main() -> None:
    summary = json.loads(SUMMARY_PATH.read_text(encoding="utf-8"))
    validate_summary(summary)
    print("NasjonKPI public summary v1 is valid and public-safe.")


if __name__ == "__main__":
    main()
