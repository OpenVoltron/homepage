"""Export only approved aggregate columns. Never read or publish episode records."""
import argparse
import csv
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--source", type=Path, required=True, help="Voltron paper/exp_analysis directory")
args = parser.parse_args()
sources = []


def read_table(relative):
    path = args.source / relative
    sources.append({"table": relative, "sha256": hashlib.sha256(path.read_bytes()).hexdigest()})
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def search_row(row, branch):
    return {
        "method": row["method"], "branch": branch, "n": int(row["n"]),
        "score": float(row["primary_mean"]),
        "scoreLow": float(row["primary_ci_low"]), "scoreHigh": float(row["primary_ci_high"]),
        "successes": int(row["succ_joint_n"]), "successRate": float(row["succ_joint_rate"]),
        "successLow": float(row["succ_joint_ci_low"]), "successHigh": float(row["succ_joint_ci_high"]),
    }


groups = read_table("exp1_t1_t3_main/tables/summary_by_group.csv")
branches = read_table("exp1_t1_t3_main/tables/summary_by_branch.csv")
search = [search_row(row, "overall") for row in groups if row["group"] == "T1_search"]
search += [search_row(row, row["branch"]) for row in branches if row["family"] == "T1"]
simulation = {}
for row in branches:
    condition = simulation.setdefault(row["branch"], {
        "branch": row["branch"], "family": row["family"],
        "metric": row["table_metric"], "results": {},
    })
    condition["results"][row["method"]] = {
        "n": int(row["n"]), "value": float(row["table_mean"]),
    }
overall = [{
    "method": row["method"], "n": int(row["n"]), "successes": int(row["succ_joint_n"]),
    "value": float(row["succ_joint_rate"]), "low": float(row["succ_joint_ci_low"]),
    "high": float(row["succ_joint_ci_high"]),
} for row in groups if row["group"] == "overall_T1_T3"]
robot = []
for row in read_table("exp6_real_robot/tables/summary_by_scenario.csv"):
    robot.append({
        "scenario": row["scenario_id"], "method": row["method"], "n": int(row["n"]),
        "successes": int(row["successes"]), "rate": float(row["success_rate"]),
        "low": float(row["wilson_lower"]), "high": float(row["wilson_upper"]),
        "unassistedKnown": int(row["unassisted_joint_known_n"]),
        "unassistedSuccesses": int(row["unassisted_joint_successes"]),
    })
costs = []
for row in read_table("exp6_real_robot/tables/execution_costs.csv"):
    if row["metric"] in {"task_execution_s", "central_call_count"}:
        costs.append({
            "scenario": row["scenario_id"], "method": row["method"], "metric": row["metric"],
            "allMean": float(row["all_run_mean"]),
            "successMean": None if row["successful_run_conditional_mean"] == "unmeasured" else float(row["successful_run_conditional_mean"]),
            "amortized": None if row["amortized_per_success"] == "unmeasured" else float(row["amortized_per_success"]),
        })

output = ROOT / "src/content/statistics.json"
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text(json.dumps({"simulation": list(simulation.values()), "overall": overall, "search": search, "robot": robot, "costs": costs}, indent=2) + "\n")
# Build-time provenance is kept outside public/ and is not imported by the website.
(ROOT / "docs").mkdir(exist_ok=True)
(ROOT / "docs/statistics-sources.json").write_text(json.dumps(sources, indent=2) + "\n")
print(f"Exported {len(search)} search, {len(robot)} robot, {len(costs)} aggregate cost rows.")
