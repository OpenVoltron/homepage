"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { asset, navigation } from "@/lib/site";
import { AgentGlyph } from "./agent-glyph";
import { Reveal } from "./reveal";
import { Arrow } from "./site-shell";
import { TaskIllustration } from "./task-illustration";
import styles from "./home.module.css";

const demos = {
  two: {
    label: "Two packs",
    video: "/media/table-b-demo.mp4",
    poster: "/media/table-b-poster.jpg",
    result: "The robot moves one pack to Table B, leaves one on Table A, and reports with a photo.",
  },
  one: {
    label: "One pack",
    video: "/media/table-a-demo.mp4",
    poster: "/media/table-a-poster.webp",
    result: "Vision confirms a single pack. The robot leaves it in place and reports back.",
  },
} as const;

// Paper Fig. 6 and real-robot cost analysis use strict joint success.
const highlights = [
  { label: "Joint task success", value: "88%", comparison: "22/25 vs. 11/25" },
  { label: "Fewer Brain calls per joint success", value: "81%", comparison: "12.4 vs. 63.9" },
  {
    label: "Less Brain context growth",
    value: "69%",
    comparison: "11.3k vs. 36.0k tokens per run",
  },
] as const;

export function Home() {
  const [selectedDemo, setSelectedDemo] = useState<keyof typeof demos>("two");
  const demo = demos[selectedDemo];

  return (
    <main id="main" className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.art}>
          <Image
            className={styles.logoLight}
            src={asset("/images/voltron-light.webp")}
            width={1200}
            height={851}
            alt="OpenVoltron: a cubist composition of a robot and five lions"
            priority
            sizes="(max-width: 700px) 94vw, 680px"
          />
          <Image
            className={styles.logoDark}
            src={asset("/images/voltron-dark.webp")}
            width={1200}
            height={851}
            alt=""
            aria-hidden="true"
            priority
            sizes="(max-width: 700px) 94vw, 680px"
          />
        </div>
        <h1>
          Embodied intelligence, <em>composed.</em>
        </h1>
        <nav className={styles.heroLinks} aria-label="Explore Voltron">
          {navigation.slice(1).map(({ href, label }) => (
            <Link href={href} key={href}>
              {label} <Arrow />
            </Link>
          ))}
        </nav>
        <nav
          className={`${styles.heroLinks} ${styles.resourceLinks}`}
          aria-label="Project resources"
        >
          <Link href="/">
            GitHub <Arrow />
          </Link>
          <Link href="/">
            arXiv <Arrow />
          </Link>
        </nav>
      </section>

      <section className={styles.statement} aria-label="How Voltron works">
        <span className={styles.compositionMark} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p className={styles.intro}>
          Voltron uses explicit contracts to connect global planning with vision, navigation, and
          manipulation. Specialists adapt to what they observe, ask one another for help when
          needed, and return evidence so the system can verify each outcome before moving on.
        </p>
        <details className={styles.paper}>
          <summary>Paper overview</summary>
          <p>
            <strong>
              Contract-driven multi-agent coordination of heterogeneous robotic capabilities
            </strong>
          </p>
          <p>
            In BEHAVIOR-1K simulation and on the ASR-01 robot, we study how responsibility contracts
            let specialists coordinate, recover locally, and verify task completion.
          </p>
        </details>
      </section>

      <section id="demo" aria-labelledby="demo-title" className={styles.demo}>
        <div className={styles.demoHeading}>
          <h2 id="demo-title">One task, two outcomes</h2>
          <span>ASR-01 · Real robot</span>
        </div>
        <blockquote>
          Check Table A. If there are two packs, move one to Table B. If there’s one, leave it in
          place.
        </blockquote>
        <div
          className={styles.demoSelector}
          role="group"
          aria-label="Choose the initial tissue count"
        >
          {(Object.keys(demos) as (keyof typeof demos)[]).map((id) => (
            <button
              key={id}
              type="button"
              aria-controls="demo-video"
              aria-pressed={id === selectedDemo}
              onClick={() => setSelectedDemo(id)}
            >
              {demos[id].label}
            </button>
          ))}
        </div>
        <video
          key={demo.video}
          id="demo-video"
          controls
          muted
          playsInline
          preload="metadata"
          width={1920}
          height={1080}
          src={asset(demo.video)}
          poster={asset(demo.poster)}
          aria-label={`${demo.label} on Table A`}
          aria-describedby="demo-result"
        />
        <p id="demo-result" aria-live="polite">
          {demo.result}
        </p>
      </section>

      <section className={styles.topic}>
        <div>
          <h2>Architecture</h2>
          <p>
            Brain assigns the goal. Specialists use live observations to carry it out, ask each
            other for help and return evidence before the task moves on.
          </p>
          <Link className="text-link" href="/architecture/">
            Meet the architecture <Arrow />
          </Link>
        </div>
        <div
          className={styles.handoff}
          role="group"
          aria-label="Brain coordinates specialists through Harness"
        >
          <div className={styles.node}>
            <AgentGlyph id="brain" />
            Brain
          </div>
          <div className={styles.node}>
            <AgentGlyph id="harness" />
            Harness
          </div>
          <div className={styles.peers} role="group" aria-label="Specialists">
            {(["vision", "navigation", "action"] as const).map((id) => (
              <div className={styles.node} key={id}>
                <AgentGlyph id={id} />
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.topic}>
        <div>
          <h2>Benchmark</h2>
          <p>
            Can a robot keep searching for a missing object, follow a changing instruction or reuse
            an earlier experience? Five task families put coordination to the test.
          </p>
          <Link className="text-link" href="/benchmark/">
            Explore the benchmark <Arrow />
          </Link>
        </div>
        <TaskIllustration selected={0} />
      </section>

      <section id="results" className={styles.topic} aria-labelledby="results-title">
        <div>
          <h2 id="results-title">Experiments</h2>
          <p>
            We compare coordination strategies in BEHAVIOR-1K simulation and on the ASR-01 mobile
            robot.
          </p>
          <Link className="text-link" href="/experiments/">
            View the results <Arrow />
          </Link>
        </div>
        <Reveal className={styles.resultsSummary}>
          <figure>
            <figcaption>ASR-01 · Voltron vs. ReAct-style · 25 paired trials</figcaption>
            <dl className={styles.highlights}>
              {highlights.map(({ label, value, comparison }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <strong>{value}</strong>
                    <span>{comparison}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </figure>
        </Reveal>
      </section>
    </main>
  );
}
