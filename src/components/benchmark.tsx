"use client";

import { useState } from "react";
import Link from "next/link";
import { tasks } from "@/content/benchmark";
import { Arrow } from "./site-shell";
import { BenchmarkScene } from "./benchmark-scenes";

export function Benchmark() {
  const [selected, setSelected] = useState(0);
  const task = tasks[selected];
  return (
    <main id="main" className="page-wrap benchmark-page">
      <div className="page-heading">
        <h1>
          Put collaboration <em>to the test.</em>
        </h1>
      </div>
      <section className="benchmark-scale" aria-label="Benchmark scale">
        <div>
          <strong>{tasks.length}</strong>
          <span>task families</span>
        </div>
        <div>
          <strong>7</strong>
          <span>T1–T3 templates</span>
        </div>
        <div>
          <strong>19</strong>
          <span>T1–T3 branches</span>
        </div>
        <div>
          <strong>760</strong>
          <span>T1–T3 simulation runs</span>
        </div>
      </section>
      <section className="task-explorer" aria-label="Task families">
        <div className="task-list" role="group" aria-label="Choose a task family">
          {tasks.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setSelected(index)}
              aria-label={`${item.id} · ${item.title}`}
              aria-pressed={selected === index}
              aria-controls="task-detail"
              className={selected === index ? "active" : ""}
            >
              <span>{item.id}</span>
              <strong>{item.title}</strong>
              <Arrow />
            </button>
          ))}
        </div>
        <div id="task-detail" className="task-detail" data-color={task.color} aria-live="polite">
          <BenchmarkScene task={task.id} />
          <blockquote>{task.prompt}</blockquote>
          <p>{task.description}</p>
        </div>
      </section>
      <section className="evaluation-section">
        <h2>What counts as completion?</h2>
        <div className="evaluation-equation">
          <div>
            <span className="evaluation-icon">◇</span>
            <h3>Physical outcome</h3>
          </div>
          <span className="equation-operator">∩</span>
          <div>
            <span className="evaluation-icon">◉</span>
            <h3>Supporting evidence</h3>
          </div>
          <span className="equation-operator">∩</span>
          <div>
            <span className="evaluation-icon">≋</span>
            <h3>Consistent report</h3>
          </div>
          <span className="equation-operator">=</span>
          <div className="equation-result">
            <h3>Joint success</h3>
          </div>
        </div>
      </section>
      <div className="benchmark-context">
        <Link href="/experiments/" className="text-link">
          View the results <Arrow />
        </Link>
      </div>
    </main>
  );
}
