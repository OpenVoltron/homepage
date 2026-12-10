"use client";

import { useState } from "react";
import statistics from "@/content/statistics.json";
import { methods, robotConditions, searchConditions } from "@/content/experiment-labels";
import { usePreferences, useText } from "./preferences";
import { ResultChart } from "./result-chart";
import { Reveal } from "./reveal";

export function Experiments() {
  const t = useText();
  const { language } = usePreferences();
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
          {t("Collaboration", "协同，")} <em>{t("in numbers.", "以数据呈现。")}</em>
        </h1>
        <nav className="section-navigation" aria-label={t("Experiment sections", "实验章节")}>
          <a href="#search">
            {t("T1 · Simulation", "T1 · 仿真")} <span>↓</span>
          </a>
          <a href="#real-world">
            {t("Real world", "真机实验")} <span>↓</span>
          </a>
        </nav>
      </div>
      <section id="search" className="experiment-section">
        <div className="experiment-heading">
          <div>
            <span className="eyebrow">BEHAVIOR-1K</span>
            <h2>{t("Search under uncertainty", "不确定目标搜索")}</h2>
          </div>
          <span className="sample-count">
            240 <small>{t("runs", "次运行")}</small>
          </span>
        </div>
        <div className="experiment-controls">
          <label className="select-label">
            <span id="condition-label">{t("Condition", "条件")}</span>
            <select
              aria-labelledby="condition-label"
              value={branch}
              onChange={(event) => setBranch(event.target.value)}
            >
              {searchConditions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item[language]}
                  {item.id !== "overall" ? ` · ${item.id}` : ""}
                </option>
              ))}
            </select>
          </label>
          <div
            className="segmented-control"
            role="group"
            aria-label={t("Search metric", "搜索指标")}
          >
            <button aria-pressed={metric === "score"} onClick={() => setMetric("score")}>
              {t("Search score", "搜索得分")}
            </button>
            <button aria-pressed={metric === "joint"} onClick={() => setMetric("joint")}>
              {t("Joint success", "联合成功")}
            </button>
          </div>
        </div>
        <ResultChart
          rows={searchRows}
          title={t(
            metric === "score" ? "Mean search score" : "Joint success rate",
            metric === "score" ? "平均搜索得分" : "联合成功率",
          )}
          percentage={metric === "joint"}
        />
      </section>
      <section id="real-world" className="experiment-section real-world-section">
        <div className="experiment-heading">
          <div>
            <span className="eyebrow">VOLTRON ASR-01</span>
            <h2>{t("From simulation to the real world", "从仿真走向真实世界")}</h2>
          </div>
          <span className="sample-count">
            25 <small>{t("paired trials", "组配对")}</small>
          </span>
        </div>
        <div className="experiment-controls">
          <label className="select-label">
            <span id="scenario-label">{t("Scenario", "场景")}</span>
            <select
              aria-labelledby="scenario-label"
              value={scenario}
              onChange={(event) => setScenario(event.target.value)}
            >
              {robotConditions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item[language]}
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
          title={t("Final task success rate", "最终任务成功率")}
          percentage
        />
        <details className="protocol-details">
          <summary>{t("Unassisted joint success", "无辅助联合成功")}</summary>
          <div className="unassisted-stats">
            {robotRows.map((row) => (
              <div key={row.method}>
                <span>{methods[row.method][language]}</span>
                <strong>
                  {row.unassistedSuccesses} / {row.unassistedKnown}
                </strong>
                <small>{t("known outcomes", "已知结果")}</small>
              </div>
            ))}
          </div>
        </details>
        <div className="scenario-overview">
          <h3>{t("Across the five scenarios", "五个场景的表现")}</h3>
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
                aria-label={`${item[language]}: ${statistics.robot
                  .filter((row) => row.scenario === item.id)
                  .map((row) => `${methods[row.method][language]} ${row.successes}/${row.n}`)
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
                <strong>{item[language]}</strong>
                <small>{item.id}</small>
              </button>
            ))}
          </Reveal>
        </div>
        <div className="cost-section">
          <div className="section-line">
            <h3>{t("Execution cost", "执行代价")}</h3>
            <label className="sr-only" htmlFor="cost-basis">
              {t("Cost basis", "代价口径")}
            </label>
            <select
              id="cost-basis"
              value={costMode}
              onChange={(event) => setCostMode(event.target.value as typeof costMode)}
            >
              <option value="allMean">{t("Mean · all runs", "全部运行均值")}</option>
              <option value="successMean">{t("Mean · successful runs", "成功运行均值")}</option>
              <option value="amortized">{t("Amortized per success", "每成功摊销成本")}</option>
            </select>
          </div>
          <div className="table-scroll">
            <table>
              <caption className="sr-only">
                {t("Execution cost for the selected scenario", "所选场景的执行代价")}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{t("Method", "方法")}</th>
                  <th scope="col">{t("Adjusted time (min)", "调整后执行时间（分钟）")}</th>
                  <th scope="col">{t("Brain model calls", "Brain 模型调用次数")}</th>
                </tr>
              </thead>
              <tbody>
                {["full_voltron", "central_feedback_planner"].map((method) => (
                  <tr key={method}>
                    <th scope="row">{methods[method][language]}</th>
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
