"use client";

import Image from "next/image";
import Link from "next/link";
import { methods } from "@/content/experiment-labels";
import statistics from "@/content/statistics.json";
import { asset, navigation } from "@/lib/site";
import { AgentGlyph } from "./agent-glyph";
import { Arrow } from "./site-shell";
import { TaskIllustration } from "./task-illustration";
import styles from "./home.module.css";

const robotResults = statistics.robot
  .filter((row) => row.scenario === "overall")
  .sort((a, b) => b.rate - a.rate);

export function Home() {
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
          {navigation.slice(1).map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
              <Arrow />
            </Link>
          ))}
        </nav>
      </section>

      <section className={styles.statement}>
        <span className={styles.compositionMark} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p>
          One task, many capabilities. Voltron brings reasoning, perception, navigation and action
          into a shared loop — with evidence at every handoff and experience carried into the next
          task.
        </p>
      </section>

      <section id="demo" aria-labelledby="demo-title" className={styles.demo}>
        <div className={styles.demoHeading}>
          <h2 id="demo-title">Checking the tissues on Table A</h2>
          <span>ASR-01 · Real robot · 1:42</span>
        </div>
        <blockquote>
          “Check the tissues on Table A. If there are two packs, move one. If there’s only one,
          leave it there.”
        </blockquote>
        <video
          controls
          muted
          playsInline
          preload="metadata"
          width={1920}
          height={1080}
          src={asset("/media/table-a-demo.mp4")}
          poster={asset("/media/table-a-poster.webp")}
          aria-labelledby="demo-title"
          aria-describedby="demo-result"
        />
        <p id="demo-result">
          Navigation recovers from an interrupted approach. At the table, Vision confirms a single
          pack. The robot leaves it in place and reports back.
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

      <section className={styles.topic}>
        <div>
          <h2>Experiments</h2>
          <p>
            We compare coordination strategies in simulation and on a physical robot. On ASR-01, the
            same five office scenarios put each system through 25 trials.
          </p>
          <Link className="text-link" href="/experiments/">
            View the results <Arrow />
          </Link>
        </div>
        <figure className={styles.chart}>
          <figcaption>Final task success on ASR-01</figcaption>
          {robotResults.map((row) => (
            <div className={styles.result} key={row.method}>
              <div>
                {methods[row.method].label}{" "}
                <strong>
                  {row.successes}/{row.n}
                </strong>
              </div>
              <div className={styles.track} aria-hidden="true">
                <i
                  style={{
                    width: `${row.rate * 100}%`,
                    backgroundColor: `var(--${methods[row.method].color})`,
                  }}
                />
              </div>
            </div>
          ))}
        </figure>
      </section>
    </main>
  );
}
