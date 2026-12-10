"use client";

import type { ContractExample, StageId } from "@/content/architecture";
import { usePreferences, useText } from "./preferences";
import { BottleScene, BottleTarget } from "./bottle-scene";
import styles from "./contract-art.module.css";

export function ContractTarget({ example }: { example: ContractExample }) {
  return <BottleTarget task={example.id} />;
}

export function ContractStageArt({ stage, example }: { stage: StageId; example: ContractExample }) {
  const t = useText();
  const { language } = usePreferences();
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
          <span>{t("Holds responsibility", "持有主责任")}</span>
        </div>
        <div className={styles.child}>
          <div className={styles.childHeading}>
            <i>
              K<sub>c</sub>
            </i>
            <strong>{example.peer}</strong>
          </div>
          <BottleScene task={example.id} stage={stage} />
          <p>
            {stage === "childReturn"
              ? t("Peer evidence returned", "协助证据已返回")
              : example.assistance[language]}
          </p>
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
          <span>
            {incomplete ? t("Evidence incomplete", "证据未齐") : example.result[language]}
          </span>
          <strong>{stage === "success" ? "✓" : incomplete ? "○" : t("Review", "待核验")}</strong>
        </div>
      )}
      {stage === "continue" && (
        <div className={styles.verdict}>
          {t("Continue", "继续")} ↩ {example.owner}
        </div>
      )}
      {stage === "success" && (
        <div className={styles.verdict}>{t("Success → close K", "成功 → 关闭 K")}</div>
      )}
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
            {stage === "return"
              ? t("Verified outcome & evidence", "核验结果与证据")
              : t("Unresolved outcome & state", "未完成的结果与状态")}
          </span>
          <b>↗ Brain</b>
        </div>
      )}
      {failure && !returned && (
        <div className={styles.verdict}>
          {stage === "exhausted"
            ? t("Budget exhausted", "预算耗尽")
            : stage === "fault"
              ? t("Execution interrupted", "执行受阻")
              : t("Retry within K", "在契约 K 内重试")}
        </div>
      )}
    </div>
  );
}
