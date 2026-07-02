from collections import Counter

from ..data import incidents


def get_metrics() -> dict:
    # Future: Genie Spaces can answer natural-language analytics over these incident records.
    by_type = Counter(item.incident_type for item in incidents)
    by_location = Counter(item.location for item in incidents)
    by_severity = Counter(item.severity.value for item in incidents)
    by_month = Counter(item.reported_at.strftime("%b") for item in incidents)

    return {
        "total_incidents": len(incidents),
        "open_incidents": sum(1 for item in incidents if item.status != "Closed"),
        "high_severity_incidents": sum(1 for item in incidents if item.severity.value in {"High", "Critical"}),
        "near_misses": sum(1 for item in incidents if item.incident_type == "Near Miss"),
        "incidents_by_type": [{"name": key, "value": value} for key, value in by_type.items()],
        "incidents_by_location": [{"name": key, "value": value} for key, value in by_location.items()],
        "monthly_trend": [{"month": key, "incidents": value} for key, value in sorted(by_month.items())],
        "severity_breakdown": [{"name": key, "value": value} for key, value in by_severity.items()],
    }
