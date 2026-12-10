"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { fieldStories, searchFrames, type FieldStory } from "@/content/field-stories";
import { asset } from "@/lib/site";
import { usePreferences, useText } from "./preferences";
import styles from "./field-stories.module.css";

function ExperimentClip({ story }: { story: FieldStory }) {
  const t = useText();
  const { language } = usePreferences();
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = video.current;
    return () => {
      element?.pause();
      element?.removeAttribute("src");
      element?.load();
    };
  }, []);

  async function play() {
    setStarted(true);
    setFailed(false);
    try {
      await video.current?.play();
    } catch {
      setStarted(false);
      setFailed(true);
    }
  }

  return (
    <div className={styles.clip}>
      <video
        ref={video}
        src={asset(story.video)}
        poster={asset(story.image)}
        width={800}
        height={600}
        preload="none"
        controls={started}
        playsInline
        muted
        aria-label={story.title[language]}
        aria-describedby={`clip-description-${story.id}`}
        onError={() => {
          setFailed(true);
          setStarted(false);
        }}
      />
      {!started && (
        <button
          className={styles.play}
          onClick={play}
          aria-label={`${t("Play clip", "播放片段")} — ${story.title[language]}`}
        >
          <span aria-hidden="true">▷</span>
          {t("Play clip", "播放片段")}
        </button>
      )}
      <p id={`clip-description-${story.id}`} className="sr-only">
        {story.clipDescription[language]}
      </p>
      {failed && (
        <p role="status" className={styles.error}>
          {t("The clip could not play. Try again.", "片段未能播放，请重试。")}
        </p>
      )}
    </div>
  );
}

export function FieldStories() {
  const t = useText();
  const { language } = usePreferences();
  const [selected, setSelected] = useState(0);
  const story = fieldStories[selected];
  return (
    <section className={styles.showcase} aria-labelledby="field-heading">
      <h2 id="field-heading">{t("Through the robot’s eyes.", "从机器人的视角。")}</h2>
      <div className={styles.storyLayout}>
        <ExperimentClip key={story.id} story={story} />
        <div className={styles.conversation} id="field-story" aria-live="polite">
          <span className={styles.speaker}>
            {t("You", "你")} <span aria-hidden="true">↓</span>
          </span>
          <p className={styles.instruction}>{story.instruction[language]}</p>
          <span className={styles.replySpeaker}>
            Voltron <span aria-hidden="true">↗</span>
          </span>
          <blockquote>{story.result[language]}</blockquote>
        </div>
      </div>
      <div
        className={styles.storySelector}
        role="group"
        aria-label={t("Real-robot tasks", "实机任务")}
      >
        {fieldStories.map((item, index) => (
          <button
            key={item.id}
            aria-pressed={selected === index}
            aria-controls="field-story"
            onClick={() => setSelected(index)}
          >
            <Image src={asset(item.image)} alt="" width={120} height={90} sizes="120px" />
            <span>{item.title[language]}</span>
            <b aria-hidden="true">↗</b>
          </button>
        ))}
      </div>
    </section>
  );
}

export function SearchTrace() {
  const t = useText();
  const { language } = usePreferences();
  return (
    <section className={styles.trace} aria-labelledby="search-trace-heading">
      <h2 id="search-trace-heading">{t("A search in practice.", "一次真实的搜索。")}</h2>
      <div className={styles.frames}>
        {searchFrames.map((frame) => (
          <figure key={frame.image}>
            <Image
              src={asset(frame.image)}
              alt={frame.alt[language]}
              width={640}
              height={480}
              sizes="(max-width: 540px) 89vw, 30vw"
            />
            <figcaption>
              <span>{frame.actor}</span>
              <strong>{frame.title[language]}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className={styles.traceText}>
        {t(
          "Navigation asks Vision to inspect the scene, then changes viewpoint when the fan is not confirmed. A second inspection identifies it in room1; Brain then requests the photograph.",
          "Navigation 请求 Vision 检查画面，未确认风扇后继续换位。第二次检查确认目标在 room1，随后 Brain 安排拍照交付。",
        )}
      </p>
    </section>
  );
}
