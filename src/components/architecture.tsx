"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { SpecialistPanel } from "./specialist-panel";
import { specialists } from "@/content/specialists";
import { memoryExamples } from "@/content/architecture-examples";
import {
  responsibilities,
  completeSteps,
  stages,
  contractExamples,
  getContractStage,
  type ContractExample,
  type StageId,
} from "@/content/architecture";
import { Arrow } from "./site-shell";
import { AgentGlyph } from "./agent-glyph";
import { ViewpointTrace } from "./field-stories";
import { ContractTarget, ContractStageArt } from "./contract-art";
import { TransportReplay } from "./architecture-replay";
import styles from "./architecture.module.css";

function Exchange({ down, up, label }: { down: ReactNode; up: ReactNode; label: string }) {
  return (
    <div className={styles.exchange} role="group" aria-label={label}>
      <span className={styles.down}>{down}</span>
      <span className={styles.up}>{up}</span>
    </div>
  );
}

function SpecialistCapabilities() {
  const [selected, setSelected] = useState<keyof typeof specialists | null>(null);
  return (
    <div role="group" aria-label="Specialist agents">
      <svg
        className={styles.sharedCalls}
        viewBox="0 0 360 70"
        role="img"
        aria-label="The assigned specialist can use a tool through a skill or call the tool directly."
      >
        <g className={styles.skillPath}>
          <path d="M136 17h36m-5-4 5 4-5 4 M228 17h54m-5-4 5 4-5 4" />
        </g>
        <g className={styles.directPath}>
          <path d="M70 31v18q0 5 5 5h83m79 0h66q5 0 5-5V32m-4 5 4-5 4 5" />
          <text x="198" y="58">
            Direct call
          </text>
        </g>
        <text x="70" y="22">
          Assigned specialist
        </text>
        <text x="200" y="22">
          Skill
        </text>
        <text x="308" y="22">
          Tool
        </text>
      </svg>
      <div className={styles.specialists}>
        {(["vision", "navigation", "action"] as const).map((id) => (
          <button
            key={id}
            type="button"
            id={`specialist-${id}`}
            aria-expanded={selected === id}
            aria-controls={`capabilities-${id}`}
            onClick={() => setSelected(selected === id ? null : id)}
          >
            <AgentGlyph id={id} />
            <strong>{specialists[id].name}</strong>
          </button>
        ))}
        {(["vision", "navigation", "action"] as const).map((id) => {
          return (
            <section
              hidden={selected !== id}
              id={`capabilities-${id}`}
              key={id}
              className={styles.capabilities}
              aria-labelledby={`specialist-${id}`}
            >
              <SpecialistPanel id={id} />
            </section>
          );
        })}
      </div>
    </div>
  );
}

function MemoryStores() {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <div className={styles.memoryStores} role="group" aria-label="Long-term memory examples">
        {memoryExamples.map((entry, index) => (
          <button
            key={entry.name}
            type="button"
            aria-pressed={index === selected}
            aria-controls="memory-example"
            onClick={() => setSelected(index)}
          >
            {entry.name}
          </button>
        ))}
      </div>
      <p id="memory-example" aria-live="polite">
        {memoryExamples[selected].example}
      </p>
    </>
  );
}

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
      <Exchange
        label="Brain sends a subtask to Harness. Harness returns the outcome and evidence to Brain."
        down={
          <>
            Subtask <i>q</i>
          </>
        }
        up="Outcome & evidence"
      />
      <div className={styles.harness}>
        <h2>Embodied Harness</h2>
        <div className={styles.escalationExit}>Escalate to Brain</div>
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
          <div className={styles.stateBand}>
            <div className={styles.liveState}>Harness live state</div>
            <div className={styles.projection}>
              <span>State projection</span>
              <i aria-hidden="true" />
            </div>
            <details className={styles.memory}>
              <summary>
                <AgentGlyph id="memory" />
                <strong>Memory</strong>
                <b aria-hidden="true">＋</b>
              </summary>
              <div className={styles.memoryFlow}>
                <div className={styles.memoryNode}>
                  <strong>Working memory</strong>
                  <p>
                    Shares current task progress, observations and evidence with Brain and the
                    specialists.
                  </p>
                </div>
                <Exchange
                  label="Working memory and long-term memory exchange experience."
                  down="Consolidate after task"
                  up="Retrieve for task"
                />
                <div className={styles.memoryNode}>
                  <strong>Long-term memory</strong>
                  <p>Retrieved experience informs the next task through working memory.</p>
                  <MemoryStores />
                </div>
                <p className={styles.memoryNote}>
                  In this example, Memory recalls a previous approach. If a live check finds the
                  approach blocked, the specialist updates the plan. Memory can revise or invalidate
                  the old entry after checking the new evidence.
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>
      <Exchange
        label="Harness sends a contract to the assigned specialist. The specialist reports each step back to Harness."
        down={
          <>
            <i>K</i> Contract
          </>
        }
        up={
          <>
            <i>R</i> Stepwise report
          </>
        }
      />
      <SpecialistCapabilities />
    </section>
  );
}
function Contract({ stage, example }: { stage: StageId; example: ContractExample }) {
  const verified = stage === "success" || stage === "return";
  const closed = stage === "return";
  return (
    <div className={styles.contract} data-closed={closed} data-verified={verified}>
      <div className={styles.contractHeader}>
        <i>K</i>
        <small>Responsibility contract</small>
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
      <dl className={styles.boundaryList}>
        <div>
          <dt>
            <i>U</i>
            <small>Authorized tools and skills</small>
          </dt>
          <dd>{example.authority}</dd>
        </div>
        <div>
          <dt>
            <i>B</i>
            <small>Delegation budgets</small>
          </dt>
          <dd>Limits on local steps, recovery retries and assistance calls.</dd>
        </div>
        <div>
          <dt>
            <i>X</i>
            <small>Termination and control-handoff conditions</small>
          </dt>
          <dd>Return on verified success, unrecoverable failure or budget exhaustion.</dd>
        </div>
      </dl>
      <div className={styles.contractState}>{closed ? "Closed" : "Open"}</div>
    </div>
  );
}

export function Architecture() {
  const [exampleIndex, setExampleIndex] = useState(0);
  const example = contractExamples[exampleIndex];
  const [stepIndex, setStepIndex] = useState(0);
  const stageId = completeSteps[stepIndex];
  const stage = getContractStage(stageId, example);
  return (
    <main id="main" className="page-wrap">
      <div className="page-heading">
        <h1>
          Coordination <em>by contract.</em>
        </h1>
      </div>
      <ArchitectureMap />
      <TransportReplay />
      <section id="contract" className={styles.explorer} aria-label="Follow a contract">
        <div className={styles.taskHeader}>
          <h2>Follow a contract</h2>
          <p className={styles.exampleTask}>
            <span>Example task</span>The blue bottle → the coffee table.
          </p>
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
        <div id="contract-execution" className={styles.explorerBody}>
          <Contract stage={stageId} example={example} />
          <div className={styles.execution} data-responsibility={stage.responsibility}>
            <div className={styles.storyHeader}>
              <strong>Complete</strong>
              <span>
                Step {stepIndex + 1} of {completeSteps.length}
              </span>
            </div>
            <div key={example.id + stageId} className={styles.artifact}>
              <ContractStageArt stage={stageId} example={example} />
              {stageId === "report" && (
                <span className={styles.frameStatus}>Report · {example.result}</span>
              )}
              {stageId === "success" && (
                <span className={styles.frameStatus}>✓ Evidence verified</span>
              )}
              {stageId === "return" && (
                <span className={styles.frameStatus}>Outcome returned to Brain</span>
              )}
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
                {completeSteps.map((id, index) => (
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
                  setStepIndex(stepIndex === completeSteps.length - 1 ? 0 : stepIndex + 1)
                }
                aria-label={stepIndex === completeSteps.length - 1 ? "Restart" : "Next step"}
              >
                {stepIndex === completeSteps.length - 1 ? "↺" : "→"}
              </button>
            </div>
            <div className={styles.captionStack} aria-live="polite" aria-atomic="true">
              {completeSteps.map((id) => {
                const entry = getContractStage(id, example);
                return (
                  <div key={id} aria-hidden={id !== stageId}>
                    <div className={styles.transport}>
                      {entry.from} <b aria-hidden="true">→</b> {entry.to}
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.message}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <ViewpointTrace />
      <div className="page-end">
        <Link href="/benchmark/" className="text-link">
          Explore the benchmark <Arrow />
        </Link>
      </div>
    </main>
  );
}
