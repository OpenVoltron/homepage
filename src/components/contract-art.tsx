"use client";

import type { ContractExample, StageId } from "@/content/architecture";
import { BottleScene, BottleTarget } from "./bottle-scene";
import styles from "./contract-art.module.css";

export function ContractTarget({ example }: { example: ContractExample }) {
  return <BottleTarget task={example.id} />;
}

export function ContractStageArt({ stage, example }: { stage: StageId; example: ContractExample }) {
  const incomplete = stage === "missing" || stage === "continue";
  const evidence = ["report", "missing", "continue", "success"].includes(stage);
  const assistance = stage === "child" || stage === "childReturn";
  const failure = ["fault", "recover", "exhausted", "escalate"].includes(stage);
  const returned = stage === "return" || stage === "escalate";
  if (assistance)
    return (
      <div className={styles.nested}>
        <div className={styles.owner}>
          <i>K</i>
          <strong>{example.owner}</strong>
          <span>Holds responsibility</span>
        </div>
        <div className={styles.child}>
          <div className={styles.childHeading}>
            <i>
              K<sub>c</sub>
            </i>
            <strong>{example.peer}</strong>
          </div>
          <BottleScene task={example.id} stage={stage} />
          <p>{stage === "childReturn" ? "Peer evidence returned" : example.assistance}</p>
        </div>
        <span className={styles.returnToOwner}>↩ {example.owner}</span>
      </div>
    );
  return (
    <div className={styles.plate} data-evidence={incomplete ? "missing" : "present"}>
      <BottleScene task={example.id} stage={stage} />
      {evidence && (
        <div className={styles.evidence}>
          <i>
            R <span aria-hidden="true">↔</span> K
          </i>
          <span>{incomplete ? "Evidence incomplete" : example.result}</span>
          <strong>{stage === "success" ? "✓" : incomplete ? "○" : "Review"}</strong>
        </div>
      )}
      {stage === "continue" && <div className={styles.verdict}>Continue ↩ {example.owner}</div>}
      {stage === "success" && <div className={styles.verdict}>Success → close K</div>}
      {stage === "request" && (
        <div className={styles.assistRoute}>
          <span>{example.owner}</span>
          <b>→</b>
          <span>Harness</span>
          <b>→</b>
          <span>{example.peer}</span>
        </div>
      )}
      {returned && (
        <div className={styles.returned}>
          <span>
            {stage === "return" ? "Verified outcome & evidence" : "Unresolved outcome & state"}
          </span>
          <b>↗ Brain</b>
        </div>
      )}
      {failure && !returned && (
        <div className={styles.verdict}>
          {stage === "exhausted"
            ? "Budget exhausted"
            : stage === "fault"
              ? "Execution interrupted"
              : "Retry within K"}
        </div>
      )}
    </div>
  );
}
