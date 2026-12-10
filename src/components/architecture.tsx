"use client";

import { useState } from "react";
import Link from "next/link";
import {
  responsibilities,
  scenarios,
  stages,
  contractExamples,
  getContractStage,
  type ContractExample,
  type StageId,
} from "@/content/architecture";
import { usePreferences, useText } from "./preferences";
import { Arrow } from "./site-shell";
import { AgentGlyph } from "./agent-glyph";
import { SearchTrace } from "./field-stories";
import { ContractTarget, ContractStageArt } from "./contract-art";
import styles from "./architecture.module.css";

function ArchitectureMap() {
  const t = useText();
  const { language } = usePreferences();
  return (
    <section className={styles.map} aria-label={t("Contract-driven architecture", "契约驱动架构")}>
      <div className={styles.brainRow}>
        <span>
          {t("User task", "用户任务")} <b aria-hidden="true">→</b>
        </span>
        <div className={styles.brain}>
          <AgentGlyph id="brain" />
          <strong>Brain</strong>
        </div>
        <span>
          <b aria-hidden="true">↔</b> {t("Digital tools", "数字工具")}
        </span>
      </div>
      <div className={styles.brainLinks}>
        <span>
          ↓ {t("Subtask", "子任务")} <i>q</i>
        </span>
        <span>↑ {t("Outcome & evidence", "结果与证据")}</span>
      </div>
      <div className={styles.harness}>
        <h2>Embodied Harness</h2>
        <div className={styles.escalationExit}>↑ {t("Escalate to Brain", "升级至 Brain")}</div>
        <div className={styles.controlGraph}>
          <svg className={styles.markerDefinitions} aria-hidden="true">
            {" "}
            <defs>
              <marker
                id="control-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="m1 1 8 4-8 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </marker>
            </defs>
          </svg>
          <svg
            className={styles.desktopWires}
            viewBox="0 0 1000 230"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g fill="none" stroke="currentColor" strokeWidth="1.2" markerEnd="url(#control-arrow)">
              {["M213 109H257", "M475 109H520", "M738 109H782"].map((path) => (
                <path key={path} d={path} />
              ))}
              <path d="M625 66V42Q625 32 615 32H385Q375 32 375 42V66" />
              <path d="M880 66V12Q880 2 870 2H365Q355 2 355 12V66" />
              <path className={styles.escalationWire} d="M955 66V-12" />
              {[106, 369, 631, 894].map((x) => (
                <path
                  key={x}
                  d={`M${x} 157V197`}
                  strokeDasharray="4 5"
                  markerStart="url(#control-arrow)"
                />
              ))}
            </g>
          </svg>
          <svg
            className={styles.mobileWires}
            viewBox="0 0 500 300"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g fill="none" stroke="currentColor" strokeWidth="1.2" markerEnd="url(#control-arrow)">
              {[
                "M205 48H289",
                "M397 90V130",
                "M295 180H211",
                "M102 135V115H370V95",
                "M450 135V95",
              ].map((path) => (
                <path key={path} d={path} />
              ))}
              {[102, 397].map((x) => (
                <path
                  key={x}
                  d={`M${x} 230V270`}
                  strokeDasharray="4 5"
                  markerStart="url(#control-arrow)"
                />
              ))}
            </g>
          </svg>
          <div className={styles.returnLoops} aria-hidden="true">
            <span>{t("Resume", "恢复执行")}</span>
            <span>{t("Continue", "继续执行")}</span>
          </div>
          <span className={styles.failureLabel}>{t("Failure", "失败")}</span>
          <div className={styles.modules}>
            {responsibilities.map((item) => (
              <div className={styles.module} data-module={item.id} key={item.id}>
                {item.label[language]}
              </div>
            ))}
          </div>
          <div className={styles.liveState}>
            <span aria-hidden="true">↔</span>
            {t("Live state synchronization", "实时状态同步")}
            <span aria-hidden="true">↔</span>
          </div>
        </div>
      </div>
      <div className={styles.contractLinks}>
        <span>
          ↓ <i>K</i> {t("Contract", "契约")}
        </span>
        <span>
          ↑ <i>R</i> {t("Stepwise report", "逐步汇报")}
        </span>
      </div>
      <div className={styles.specialists}>
        {(["vision", "navigation", "action"] as const).map((id) => (
          <div key={id}>
            <AgentGlyph id={id} />
            <strong>{id[0].toUpperCase() + id.slice(1)}</strong>
            <span aria-label={t("Local execution loop", "局部执行循环")}>↻</span>
          </div>
        ))}
      </div>
      <details className={styles.memory}>
        <summary>
          <AgentGlyph id="memory" />
          <strong>Memory</strong>
          <span>{t("Shared context", "共享上下文")}</span>
          <b aria-hidden="true">＋</b>
        </summary>
        <div className={styles.memoryFlow}>
          <div>
            <strong>{t("Harness live state", "Harness 实时状态")}</strong>
            <p>
              {t(
                "Owns progress, responsibility and completion verdicts.",
                "维护任务进展、责任归属与完成判定。",
              )}
            </p>
          </div>
          <span className={styles.memoryArrow}>↓ {t("State projection", "状态投影")}</span>
          <div className={styles.workingMemory}>
            <strong>{t("Working memory", "工作记忆")}</strong>
            <p>
              {t(
                "Task context, observations and evidence provenance.",
                "任务上下文、观察与证据来源。",
              )}
            </p>
            <div>{t("Retrieved experience", "检索得到的经验")}</div>
          </div>
          <div className={styles.contextExchange}>
            ↔ {t("Shared with Brain and specialists", "与 Brain 及专家 Agent 共享")}
          </div>
          <div className={styles.memoryExchange}>
            <span>↓ {t("Consolidate after the task", "任务结束后巩固")}</span>
            <span>↑ {t("Task-conditioned retrieval", "按任务检索")}</span>
          </div>
          <div>
            <strong>{t("Long-term memory", "长期记忆")}</strong>
            <div className={styles.memoryStores}>
              {[
                t("Semantic", "语义"),
                t("Episodic", "情景"),
                t("Procedural", "程序"),
                t("Causal", "因果"),
              ].map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}

function Contract({ stage, example }: { stage: StageId; example: ContractExample }) {
  const { language } = usePreferences();
  const t = useText();
  const verified = stage === "success" || stage === "return";
  const closed = verified || stage === "exhausted" || stage === "escalate";
  return (
    <div className={styles.contract} data-closed={closed} data-verified={verified}>
      <div className={styles.contractHeader}>
        <i>K</i>
        <strong>{t("Responsibility contract", "责任契约")}</strong>
        <span>{example.owner}</span>
      </div>
      <p className={styles.goal}>{example.goal[language]}</p>
      <ContractTarget example={example} />
      <div className={styles.criteria}>
        <span>
          <b aria-hidden="true">{verified ? "✓" : "○"}</b>
          {example.criteria[0][language]}
        </span>
        <span>
          <b aria-hidden="true">{verified ? "✓" : "○"}</b>
          {example.criteria[1][language]}
        </span>
      </div>
      <details className={styles.boundaries}>
        <summary>
          {t("Execution boundaries", "执行边界")} <span aria-hidden="true">＋</span>
        </summary>
        <dl>
          <div>
            <dt>U</dt>
            <dd>{example.authority[language]}</dd>
          </div>
          <div>
            <dt>B</dt>
            <dd>
              {t(
                "Local steps, recovery retries and assistance calls each have a limit.",
                "局部步数、恢复重试与协助调用各有上限。",
              )}
            </dd>
          </div>
          <div>
            <dt>X</dt>
            <dd>
              {t(
                "Close on verified completion, unrecoverable failure or exhausted budget.",
                "核验完成、不可恢复故障或预算耗尽时结束委派。",
              )}
            </dd>
          </div>
        </dl>
      </details>
      {closed && <div className={styles.closed}>{t("Closed", "已关闭")}</div>}
    </div>
  );
}

export function Architecture() {
  const t = useText();
  const { language } = usePreferences();
  const [exampleIndex, setExampleIndex] = useState(2);
  const example = contractExamples[exampleIndex];
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const scenario = scenarios[scenarioIndex];
  const stageId = scenario.steps[stepIndex];
  const stage = getContractStage(stageId, example);
  return (
    <main id="main" className="page-wrap">
      <div className="page-heading">
        <h1>
          {t("Coordination", "以契约")} <em>{t("by contract.", "协同。")}</em>
        </h1>
      </div>
      <ArchitectureMap />
      <section
        id="contract"
        className={styles.explorer}
        aria-label={t("Follow a contract", "追踪一份契约")}
      >
        <div className={styles.taskHeader}>
          <h2>{t("The blue bottle → the coffee table.", "蓝色瓶 → 客厅茶几。")}</h2>
          <div
            className={styles.taskSelector}
            role="group"
            aria-label={t("Bottle subtasks", "瓶子子任务")}
          >
            {contractExamples.map((entry, index) => (
              <button
                key={entry.id}
                aria-pressed={exampleIndex === index}
                aria-controls="contract-execution"
                onClick={() => {
                  setExampleIndex(index);
                  setStepIndex(0);
                }}
              >
                <span>{entry.label[language]}</span>
                <span>{entry.owner}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={styles.explorerHeading}>
          <span className={styles.contractLabel}>{t("Follow a contract", "追踪一份契约")}</span>
          <div
            className={styles.scenarios}
            role="group"
            aria-label={t("Execution scenarios", "执行情境")}
          >
            {scenarios.map((entry, index) => (
              <button
                key={entry.id}
                aria-pressed={scenarioIndex === index}
                aria-controls="contract-execution"
                onClick={() => {
                  setScenarioIndex(index);
                  setStepIndex(0);
                }}
              >
                {entry.label[language]}
              </button>
            ))}
          </div>
        </div>
        <div id="contract-execution" className={styles.explorerBody}>
          <Contract stage={stageId} example={example} />
          <div className={styles.execution} data-responsibility={stage.responsibility}>
            <div className={styles.transport}>
              <span>{stage.from}</span>
              <b aria-hidden="true">→</b>
              <span>{stage.to}</span>
            </div>
            <div className={styles.stageContent} aria-live="polite" aria-atomic="true">
              <h3>{stage.title[language]}</h3>
              <div key={`${example.id}-${scenario.id}-${stageId}`} className={styles.artifact}>
                <ContractStageArt stage={stageId} example={example} />
              </div>
              <p className={styles.explanation}>{stage.message[language]}</p>
            </div>
            <div className={styles.stepControls}>
              <button
                onClick={() => setStepIndex(stepIndex - 1)}
                disabled={stepIndex === 0}
                aria-label={t("Previous step", "上一步")}
              >
                ←
              </button>
              <div
                className={styles.stepTrack}
                role="group"
                aria-label={t("Delegation steps", "委派步骤")}
              >
                {scenario.steps.map((id, index) => (
                  <button
                    key={`${index}-${id}`}
                    aria-label={stages[id].title[language]}
                    aria-current={index === stepIndex ? "step" : undefined}
                    onClick={() => setStepIndex(index)}
                  >
                    <span />
                  </button>
                ))}
              </div>
              <button
                onClick={() =>
                  setStepIndex(stepIndex === scenario.steps.length - 1 ? 0 : stepIndex + 1)
                }
                aria-label={
                  stepIndex === scenario.steps.length - 1
                    ? t("Restart", "重新查看")
                    : t("Next step", "下一步")
                }
              >
                {stepIndex === scenario.steps.length - 1 ? "↺" : "→"}
              </button>
            </div>
          </div>
        </div>
      </section>
      <SearchTrace />
      <div className="page-end">
        <Link href="/benchmark/" className="text-link">
          {t("Explore the benchmark", "探索 Benchmark")} <Arrow />
        </Link>
      </div>
    </main>
  );
}
