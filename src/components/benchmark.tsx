"use client";

import { useState } from "react";
import Link from "next/link";
import { tasks } from "@/content/benchmark";
import { usePreferences, useText } from "./preferences";
import { Arrow } from "./site-shell";

function TaskIllustration({ selected }: { selected: number }) {
  return (
    <svg className="task-illustration" viewBox="0 0 600 340" fill="none" aria-hidden="true">
      <path d="m40 95 205-64 305 97-202 116Z" fill="var(--surface)" />
      <path d="M40 95v125l308 102V244ZM550 128v108L348 322V244Z" fill="var(--tint)" />
      <g stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round">
        <path d="m40 95 205-64 305 97-202 116L40 95Z" />
        <path d="M40 95v125l308 102 202-86V128M348 244v78" />
        <path d="m245 31 5 111M40 95l210 47 300-14" opacity=".5" />
        <path d="m106 157 40-13 69 23-40 18Z" fill="var(--blue-fill)" />
        <path d="M106 157v42m69-14v40m40-58v35" />
        <path d="m381 155 46-22 63 20-44 25Z" fill="var(--ochre-fill)" />
        <path d="M381 155v45m65-22v40m44-65v39" />
        <path d="m273 163 31-12 30 14-31 14Z" fill="var(--rust-fill)" />
        <path d="m273 163 3 43 27 12 29-12 2-41M303 179v39" />
        <path d="M287 154v-28l16-7 16 8v31" fill="var(--surface)" />
        <path d="m287 126 16 8 16-7M303 134v27" />
        <circle cx="295" cy="142" r="2" fill="var(--ink)" />
        <circle cx="313" cy="142" r="2" fill="var(--ink)" />
      </g>
      <path
        key={selected}
        className="task-route"
        d={
          selected === 0
            ? "M303 220c-80 10-75-106-147-99s-51 106-9 108"
            : selected === 1
              ? "M303 220c68 27 135 4 128-32"
              : selected === 2
                ? "M145 190c55 80 225 114 298 17"
                : selected === 3
                  ? "M303 220c-80 30-78-90 12-102s110 38 125 70"
                  : "M303 220c-125 41-135-135 0-133s140 176 0 133Z"
        }
        stroke="var(--rust)"
        strokeWidth="2.5"
        strokeDasharray="6 6"
      />
      {selected === 0 && (
        <g stroke="var(--ink)" strokeWidth="2">
          <circle cx="171" cy="88" r="25" fill="var(--blue-fill)" />
          <path d="m188 108 16 18" />
          <path d="m165 91 5-10 7 10Z" />
        </g>
      )}
      {selected === 1 && (
        <g stroke="var(--ink)" strokeWidth="2">
          <path d="m412 122 11-43 19-4 6 42Z" fill="var(--olive-fill)" />
          <path d="m420 97 11 8 16-24" />
        </g>
      )}
      {selected === 2 && (
        <g stroke="var(--ink)" strokeWidth="2">
          <path d="m115 45 54-13 9 60-53 14Z" fill="var(--surface)" />
          <path d="m130 57 28-7m-25 20 27-6m-24 19 17-4" />
        </g>
      )}
      {selected === 3 && (
        <g stroke="var(--ink)" strokeWidth="2">
          <path d="m199 81 43 12-10 87-43-12Z" fill="var(--ochre-fill)" />
          <path d="m270 73 26 15-19 12m19-12h-42" />
        </g>
      )}
      {selected === 4 && (
        <g stroke="var(--ink)" strokeWidth="2">
          <path d="m378 63 35-18 37 14-35 21Z" fill="var(--blue-fill)" />
          <path d="m378 77 37 17 35-21m-72 18 37 17 35-21" />
        </g>
      )}
    </svg>
  );
}

export function Benchmark() {
  const t = useText();
  const { language } = usePreferences();
  const [selected, setSelected] = useState(0);
  const task = tasks[selected];
  return (
    <main id="main" className="page-wrap benchmark-page">
      <div className="page-heading">
        <h1>
          {t("Put collaboration", "让协同")} <em>{t("to the test.", "接受检验。")}</em>
        </h1>
      </div>
      <section className="task-explorer" aria-label={t("Task families", "任务类别")}>
        <div
          className="task-list"
          role="group"
          aria-label={t("Choose a task family", "选择任务类别")}
        >
          {tasks.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setSelected(index)}
              aria-label={`${item.id} · ${item.title[language]}`}
              aria-pressed={selected === index}
              aria-controls="task-detail"
              className={selected === index ? "active" : ""}
            >
              <span>{item.id}</span>
              <strong>{item.title[language]}</strong>
              <Arrow />
            </button>
          ))}
        </div>
        <div id="task-detail" className="task-detail" data-color={task.color} aria-live="polite">
          <TaskIllustration selected={selected} />
          <blockquote>{task.prompt[language]}</blockquote>
          <p>{task.description[language]}</p>
        </div>
      </section>
      <section className="evaluation-section">
        <h2>{t("What counts as completion?", "怎样才算完成？")}</h2>
        <div className="evaluation-equation">
          <div>
            <span className="evaluation-icon">◇</span>
            <h3>{t("Physical outcome", "物理结果")}</h3>
          </div>
          <span className="equation-operator">∩</span>
          <div>
            <span className="evaluation-icon">◉</span>
            <h3>{t("Supporting evidence", "支撑证据")}</h3>
          </div>
          <span className="equation-operator">∩</span>
          <div>
            <span className="evaluation-icon">≋</span>
            <h3>{t("Consistent report", "一致的报告")}</h3>
          </div>
          <span className="equation-operator">=</span>
          <div className="equation-result">
            <h3>{t("Joint success", "联合成功")}</h3>
          </div>
        </div>
      </section>
      <div className="benchmark-context">
        <Link href="/experiments/" className="text-link">
          {t("View the results", "查看实验结果")} <Arrow />
        </Link>
      </div>
    </main>
  );
}
