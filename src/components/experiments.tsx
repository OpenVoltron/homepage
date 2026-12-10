"use client";

import { useState } from "react";
import statistics from "@/content/statistics.json";
import { methods, robotConditions, searchConditions } from "@/content/experiment-labels";
import { ResultChart } from "./result-chart";
import { Reveal } from "./reveal";

export function Experiments() {
  const [branch, setBranch] = useState("overall");
  const [metric, setMetric] = useState<"score" | "joint">("score");
  const [scenario, setScenario] = useState("overall");
  const [costMode, setCostMode] = useState<"allMean" | "successMean" | "amortized">("allMean");
  const order = ["full_voltron", "fixed_workflow", "react_style", "central_invocation"];
  const searchRows = statistics.search
    .filter((row) => row.branch === branch)
    .sort((a, b) => order.indexOf(a.method) - order.indexOf(b.method))
    .map((row) => ({
      method: row.method,
      n: row.n,
      value: metric === "score" ? row.score : row.successRate,
      low: metric === "score" ? row.scoreLow : row.successLow,
      high: metric === "score" ? row.scoreHigh : row.successHigh,
      successes: metric === "joint" ? row.successes : undefined,
    }));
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
          <a href="#search">
            T1 · Simulation <span>↓</span>
          </a>
          <a href="#real-world">
            Real world <span>↓</span>
          </a>
        </nav>
      </div>
      <section id="search" className="experiment-section">
        <div className="experiment-heading">
          <div>
            <span className="eyebrow">BEHAVIOR-1K</span>
            <h2>Search under uncertainty</h2>
          </div>
          <span className="sample-count">
            240 <small>runs</small>
          </span>
        </div>
        <div className="experiment-controls">
          <label className="select-label">
            <span id="condition-label">Condition</span>
            <select
              aria-labelledby="condition-label"
              value={branch}
              onChange={(event) => setBranch(event.target.value)}
            >
              {searchConditions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                  {item.id !== "overall" ? ` · ${item.id}` : ""}
                </option>
              ))}
            </select>
          </label>
          <div className="segmented-control" role="group" aria-label="Search metric">
            <button aria-pressed={metric === "score"} onClick={() => setMetric("score")}>
              Search score
            </button>
            <button aria-pressed={metric === "joint"} onClick={() => setMetric("joint")}>
              Joint success
            </button>
          </div>
        </div>
        <ResultChart
          rows={searchRows}
          title={metric === "score" ? "Mean search score" : "Joint success rate"}
          percentage={metric === "joint"}
        />
      </section>
      <section id="real-world" className="experiment-section real-world-section">
        <div className="experiment-heading">
          <div>
            <span className="eyebrow">VOLTRON ASR-01</span>
            <h2>From simulation to the real world</h2>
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
        <div className="scenario-overview">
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
                        <span>{row.successes}/5</span>
                        <div className="mini-bar-track">
                          <i style={{ height: `${row.rate * 100}%` }} />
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
        <div className="cost-section">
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
