"use client";

import Image from "next/image";
import Link from "next/link";
import { asset, navigation } from "@/lib/site";
import { usePreferences, useText } from "./preferences";
import { Arrow } from "./site-shell";
import { FieldStories } from "./field-stories";

export function Home() {
  const t = useText();
  const { language } = usePreferences();
  return (
    <main id="main" className="home-main">
      <section className="hero">
        <div className="hero-art">
          <Image
            className="logo-light"
            src={asset("/images/voltron-light.webp")}
            width={1200}
            height={851}
            alt={t(
              "OpenVoltron: a cubist composition of a robot and five lions",
              "OpenVoltron：机器人与五只雄狮组成的立体主义画作",
            )}
            priority
            sizes="(max-width: 700px) 94vw, 680px"
          />
          <Image
            className="logo-dark"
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
          {t("Embodied intelligence,", "让具身能力")} <em>{t("composed.", "协同起来。")}</em>
        </h1>
        <nav className="hero-links" aria-label={t("Explore Voltron", "探索 Voltron")}>
          {navigation.slice(1).map((item) => (
            <Link href={item.href} key={item.href}>
              {item[language]}
              <Arrow />
            </Link>
          ))}
        </nav>
      </section>
      <section className="home-statement">
        <span className="composition-mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p>
          {t(
            "One task, many capabilities. Voltron brings reasoning, perception, navigation and action into a shared loop — with evidence at every handoff and experience carried into the next task.",
            "一个任务，多种能力。Voltron 将推理、感知、导航与操作连接起来，以证据支撑每一次交接，让经验参与下一次行动。",
          )}
        </p>
        <Link href="/architecture/" className="text-link">
          {t("Meet the architecture", "了解架构")} <Arrow />
        </Link>
      </section>
      <FieldStories />
    </main>
  );
}
