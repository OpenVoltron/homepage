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
import { Arrow } from "./site-shell";
import { AgentGlyph } from "./agent-glyph";
import { SearchTrace } from "./field-stories";
import { ContractTarget, ContractStageArt } from "./contract-art";
import styles from "./architecture.module.css";
function ArchitectureMap() {
  return (
    <section className={styles.map} aria-label="Contract-driven architecture">
      <div className={styles.brainRow}>
        <span>
          User task <b aria-hidden="true">→</b>
        </span>
        <div className={styles.brain}>
          <AgentGlyph id="brain" />
          <strong>Brain</strong>
        </div>
        <span>
          <b aria-hidden="true">↔</b> Digital tools
        </span>
      </div>
      <div className={styles.brainLinks}>
        <span>
          ↓ Subtask <i>q</i>
        </span>
        <span>↑ Outcome &amp; evidence</span>
      </div>
      <div className={styles.harness}>
        <h2>Embodied Harness</h2>
        <div className={styles.escalationExit}>↑ Escalate to Brain</div>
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
            <span>Resume</span>
            <span>Continue</span>
          </div>
          <span className={styles.failureLabel}>Failure</span>
          <div className={styles.modules}>
            {responsibilities.map((item) => (
              <div className={styles.module} data-module={item.id} key={item.id}>
                {item.label}
              </div>
            ))}
          </div>
          <div className={styles.liveState}>
            <span aria-hidden="true">↔</span>
            Live state synchronization
            <span aria-hidden="true">↔</span>
          </div>
        </div>
      </div>
      <div className={styles.contractLinks}>
        <span>
          ↓ <i>K</i> Contract
        </span>
        <span>
          ↑ <i>R</i> Stepwise report
        </span>
      </div>
      <div className={styles.specialists}>
        {(["vision", "navigation", "action"] as const).map((id) => (
          <div key={id}>
            <AgentGlyph id={id} />
            <strong>{id[0].toUpperCase() + id.slice(1)}</strong>
            <span aria-label="Local execution loop">↻</span>
          </div>
        ))}
      </div>
      <details className={styles.memory}>
        <summary>
          <AgentGlyph id="memory" />
          <strong>Memory</strong>
          <span>Shared context</span>
          <b aria-hidden="true">＋</b>
        </summary>
        <div className={styles.memoryFlow}>
          <div>
            <strong>Harness live state</strong>
            <p>Owns progress, responsibility and completion verdicts.</p>
          </div>
          <span className={styles.memoryArrow}>↓ State projection</span>
          <div className={styles.workingMemory}>
            <strong>Working memory</strong>
            <p>Task context, observations and evidence provenance.</p>
            <div>Retrieved experience</div>
          </div>
          <div className={styles.contextExchange}>↔ Shared with Brain and specialists</div>
          <div className={styles.memoryExchange}>
            <span>↓ Consolidate after the task</span>
            <span>↑ Task-conditioned retrieval</span>
          </div>
          <div>
            <strong>Long-term memory</strong>
            <div className={styles.memoryStores}>
              {["Semantic", "Episodic", "Procedural", "Causal"].map((name) => (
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
  const verified = stage === "success" || stage === "return";
  const closed = verified || stage === "exhausted" || stage === "escalate";
  return (
    <div className={styles.contract} data-closed={closed} data-verified={verified}>
      <div className={styles.contractHeader}>
        <i>K</i>
        <strong>Responsibility contract</strong>
        <span>{example.owner}</span>
      </div>
      <p className={styles.goal}>{example.goal}</p>
      <ContractTarget example={example} />
      <div className={styles.criteria}>
        <span>
          <b aria-hidden="true">{verified ? "✓" : "○"}</b>
          {example.criteria[0]}
        </span>
        <span>
          <b aria-hidden="true">{verified ? "✓" : "○"}</b>
          {example.criteria[1]}
        </span>
      </div>
      <details className={styles.boundaries}>
        <summary>
          Execution boundaries <span aria-hidden="true">＋</span>
        </summary>
        <dl>
          <div>
            <dt>U</dt>
            <dd>{example.authority}</dd>
          </div>
          <div>
            <dt>B</dt>
            <dd>Local steps, recovery retries and assistance calls each have a limit.</dd>
          </div>
          <div>
            <dt>X</dt>
            <dd>Close on verified completion, unrecoverable failure or exhausted budget.</dd>
          </div>
        </dl>
      </details>
      {closed && <div className={styles.closed}>Closed</div>}
    </div>
  );
}

export function Architecture() {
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
          Coordination <em>by contract.</em>
        </h1>
      </div>
      <ArchitectureMap />
      <section id="contract" className={styles.explorer} aria-label="Follow a contract">
        <div className={styles.taskHeader}>
          <h2>The blue bottle → the coffee table.</h2>
          <div className={styles.taskSelector} role="group" aria-label="Bottle subtasks">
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
                <span>{entry.label}</span>
                <span>{entry.owner}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={styles.explorerHeading}>
          <span className={styles.contractLabel}>Follow a contract</span>
          <div className={styles.scenarios} role="group" aria-label="Execution scenarios">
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
                {entry.label}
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
              <h3>{stage.title}</h3>
              <div key={`${example.id}-${scenario.id}-${stageId}`} className={styles.artifact}>
                <ContractStageArt stage={stageId} example={example} />
              </div>
              <p className={styles.explanation}>{stage.message}</p>
            </div>
            <div className={styles.stepControls}>
              <button
                onClick={() => setStepIndex(stepIndex - 1)}
                disabled={stepIndex === 0}
                aria-label="Previous step"
              >
                ←
              </button>
              <div className={styles.stepTrack} role="group" aria-label="Delegation steps">
                {scenario.steps.map((id, index) => (
                  <button
                    key={`${index}-${id}`}
                    aria-label={stages[id].title}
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
                aria-label={stepIndex === scenario.steps.length - 1 ? "Restart" : "Next step"}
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
          Explore the benchmark <Arrow />
        </Link>
      </div>
    </main>
  );
}
