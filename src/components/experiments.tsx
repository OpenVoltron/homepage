"use client";

import { useState } from "react";
import statistics from "@/content/statistics.json";
import { methods, robotConditions, searchConditions } from "@/content/experiment-labels";
import { ResultChart } from "./result-chart";
import { Reveal } from "./reveal";

const order = ["full_voltron", "fixed_workflow", "react_style", "central_invocation"] as const;
const families = [
  ["T1", "Search under uncertainty"],
  ["T2", "State-conditioned action"],
  ["T3", "Information-grounded tasks"],
] as const;
const metricLabels: Record<string, string> = {
  mean_continuous_search_score: "Mean search score",
  succ_joint: "Joint success",
  succ_physical: "Physical success",
};

type Family = (typeof families)[number][0];

function SimulationFamily({ family, title }: { family: Family; title: string }) {
  const [branch, setBranch] = useState("overall");
  const [joint, setJoint] = useState(false);
  const conditions = statistics.simulation.filter((row) => row.family === family);
  const runs = conditions.reduce(
    (total, row) => total + Object.values(row.results).reduce((sum, result) => sum + result.n, 0),
    0,
  );
  const isSearch = family === "T1";
  const ids = conditions.map((row) => row.branch);
  if (isSearch) ids.unshift("overall");
  const format = (value: number) =>
    isSearch && !joint ? value.toFixed(3) : (value * 100).toFixed(1) + "%";
  const groups = ids
    .filter((id) => branch === "overall" || branch === id)
    .map((id) => {
      const condition = conditions.find((row) => row.branch === id);
      const metric = isSearch
        ? joint
          ? "Joint success"
          : "Mean search score"
        : metricLabels[condition!.metric];
      const values = order.map((method) => {
        if (isSearch) {
          const row = statistics.search.find((row) => row.branch === id && row.method === method)!;
          return {
            value: joint ? row.successRate : row.score,
            n: row.n,
            interval: [
              joint ? row.successLow : row.scoreLow,
              joint ? row.successHigh : row.scoreHigh,
            ],
          };
        }
        return { ...condition!.results[method], interval: null };
      });
      return {
        id,
        label: id === "overall" ? "All T1" : id,
        metric,
        values,
        leads: values.slice(1).every((other) => values[0].value > other.value),
      };
    });
  return (
    <section
      id={isSearch ? "search" : family.toLowerCase()}
      className="simulation-family result-chart"
    >
      <div className="section-line">
        <h3>
          {family} · {title}
        </h3>
        <span>{runs} runs</span>
      </div>
      <div className="experiment-controls">
        <label className="select-label">
          <span>{isSearch ? "Condition" : family + " condition"}</span>
          <select value={branch} onChange={(event) => setBranch(event.target.value)}>
            <option value="overall">All conditions</option>
            {conditions.map((row) => (
              <option key={row.branch} value={row.branch}>
                {row.branch}
                {isSearch && " · " + searchConditions.find((item) => item.id === row.branch)?.label}
              </option>
            ))}
          </select>
        </label>
        {isSearch && (
          <div className="segmented-control" role="group" aria-label="Search metric">
            <button aria-pressed={!joint} onClick={() => setJoint(false)}>
              Search score
            </button>
            <button aria-pressed={joint} onClick={() => setJoint(true)}>
              Joint success
            </button>
          </div>
        )}
      </div>
      <div className="family-plots">
        {groups.map((group) => (
          <figure key={group.id} className="condition-plot">
            <figcaption>
              <strong>{group.label}</strong>
              <span>
                {group.metric} · {isSearch && !joint ? "0–1" : "0–100%"}
              </span>
            </figcaption>
            {group.values.map((row, index) => {
              const method = order[index];
              return (
                <div key={method} className="condition-row" data-color={methods[method].color}>
                  <span>{methods[method].label}</span>
                  <div className="condition-track" aria-hidden="true">
                    <i style={{ width: row.value * 100 + "%" }} />
                  </div>
                  <span
                    className={"bar-value" + (index === 0 && group.leads ? " leading-score" : "")}
                  >
                    {format(row.value)}
                  </span>
                </div>
              );
            })}
          </figure>
        ))}
      </div>
      <details className="numeric-table">
        <summary>Values by condition{isSearch && " · 95% confidence intervals"}</summary>
        <div className="table-scroll" tabIndex={0} role="region" aria-label={family + " results"}>
          <table>
            <caption className="sr-only">
              {isSearch ? "Values and 95% confidence intervals" : "Values by condition"}
            </caption>
            <thead>
              <tr>
                <th scope="col">Condition</th>
                <th scope="col">Metric</th>
                <th scope="col">n / method</th>
                {order.map((method) => (
                  <th key={method} scope="col">
                    {methods[method].label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <tr key={group.id}>
                  <th scope="row">{group.label}</th>
                  <td>{group.metric}</td>
                  <td>{group.values[0].n}</td>
                  {group.values.map((row, index) => (
                    <td key={order[index]}>
                      <span
                        className={
                          "bar-value" + (index === 0 && group.leads ? " leading-score" : "")
                        }
                      >
                        {format(row.value)}
                      </span>
                      {row.interval && (
                        <small className="table-interval">
                          {row.interval.map(format).join("–")}
                        </small>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}

export function Experiments() {
  const [scenario, setScenario] = useState("overall");
  const [costMode, setCostMode] = useState<"allMean" | "successMean" | "amortized">("allMean");
  const robotRows = statistics.robot
    .filter((row) => row.scenario === scenario)
    .sort((a) => (a.method === "full_voltron" ? -1 : 1));
  return (
    <main id="main" className="page-wrap experiments-page">
      <div className="page-heading">
        <h1>
          Collaboration <em>in numbers.</em>
        </h1>
        <nav className="section-navigation" aria-label="Experiment sections">
          <a href="#simulation">
            BEHAVIOR-1K simulation <span>↓</span>
          </a>
          <a href="#real-world">
            Real-robot trials <span>↓</span>
          </a>
        </nav>
      </div>
      <section id="simulation" className="experiment-section">
        <div className="experiment-heading">
          <div>
            <span className="eyebrow">BEHAVIOR-1K</span>
            <h2>Simulation experiments</h2>
          </div>
          <span className="sample-count">
            {statistics.overall.reduce((sum, row) => sum + row.n, 0)} <small>simulation runs</small>
          </span>
        </div>
        <ResultChart
          rows={order.map((method) => statistics.overall.find((row) => row.method === method)!)}
          title="Joint success across T1–T3"
          overview
          percentage
        />
        <p className="simulation-note">
          Each condition has 10 runs per method. Bold values mark conditions where Full Voltron
          scored higher than all three baselines.
        </p>
        {families.map(([family, title]) => (
          <SimulationFamily key={family} family={family} title={title} />
        ))}
      </section>
      <section id="real-world" className="experiment-section real-world-section">
        <div className="experiment-heading">
          <div>
            <span className="eyebrow">VOLTRON ASR-01</span>
            <h2>Real-robot experiments</h2>
          </div>
          <span className="sample-count">
            25 <small>paired trials</small>
          </span>
        </div>
        <div className="experiment-controls">
          <label className="select-label">
            <span id="scenario-label">Scenario</span>
            <select
              aria-labelledby="scenario-label"
              value={scenario}
              onChange={(event) => setScenario(event.target.value)}
            >
              {robotConditions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                  {item.id !== "overall" ? ` · ${item.id}` : ""}
                </option>
              ))}
            </select>
          </label>
        </div>
        <ResultChart
          rows={robotRows.map((row) => ({
            method: row.method,
            n: row.n,
            value: row.rate,
            low: row.low,
            high: row.high,
            successes: row.successes,
          }))}
          title="Final task success rate"
          percentage
        />
        <details className="protocol-details">
          <summary>Unassisted joint success</summary>
          <div className="unassisted-stats">
            {robotRows.map((row) => (
              <div key={row.method}>
                <span>{methods[row.method].label}</span>
                <strong>
                  {row.unassistedSuccesses} / {row.unassistedKnown}
                </strong>
                <small>known outcomes</small>
              </div>
            ))}
          </div>
        </details>
        <div className="scenario-overview result-chart">
          <h3>Across the five scenarios</h3>
          <div className="legend">
            <span data-color="rust">
              <i />
              Full Voltron
            </span>
            <span data-color="blue">
              <i />
              ReAct-style
            </span>
          </div>
          <Reveal className="scenario-grid">
            {robotConditions.slice(1).map((item) => (
              <button
                key={item.id}
                className={`scenario-column ${scenario === item.id ? "selected" : ""}`}
                aria-pressed={scenario === item.id}
                onClick={() => setScenario(item.id)}
                aria-label={`${item.label}: ${statistics.robot
                  .filter((row) => row.scenario === item.id)
                  .map((row) => `${methods[row.method].label} ${row.successes}/${row.n}`)
                  .join(", ")}`}
              >
                <div className="mini-bars" aria-hidden="true">
                  {["full_voltron", "central_feedback_planner"].map((method) => {
                    const row = statistics.robot.find(
                      (entry) => entry.scenario === item.id && entry.method === method,
                    )!;
                    return (
                      <div
                        className="mini-bar-column"
                        key={method}
                        data-color={methods[method].color}
                      >
                        <span>
                          {row.successes}/{row.n}
                        </span>
                        <div className="mini-bar-track">
                          <i style={{ width: `${row.rate * 100}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <strong>{item.label}</strong>
                <small>{item.id}</small>
              </button>
            ))}
          </Reveal>
        </div>
        <div className="cost-section result-chart">
          <div className="section-line">
            <h3>Execution cost</h3>
            <label className="sr-only" htmlFor="cost-basis">
              Cost basis
            </label>
            <select
              id="cost-basis"
              value={costMode}
              onChange={(event) => setCostMode(event.target.value as typeof costMode)}
            >
              <option value="allMean">Mean · all runs</option>
              <option value="successMean">Mean · successful runs</option>
              <option value="amortized">Amortized per success</option>
            </select>
          </div>
          <div className="table-scroll">
            <table>
              <caption className="sr-only">Execution cost for the selected scenario</caption>
              <thead>
                <tr>
                  <th scope="col">Method</th>
                  <th scope="col">Adjusted time (min)</th>
                  <th scope="col">Brain model calls</th>
                </tr>
              </thead>
              <tbody>
                {["full_voltron", "central_feedback_planner"].map((method) => (
                  <tr key={method}>
                    <th scope="row">{methods[method].label}</th>
                    {["task_execution_s", "central_call_count"].map((cost) => {
                      const value = statistics.costs.find(
                        (row) =>
                          row.scenario === scenario && row.method === method && row.metric === cost,
                      )?.[costMode];
                      return (
                        <td key={cost}>
                          {value == null
                            ? "—"
                            : (value / (cost === "task_execution_s" ? 60 : 1)).toFixed(2)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
