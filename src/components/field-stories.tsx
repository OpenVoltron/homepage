"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { fieldStories, viewpointFrames, type FieldStory } from "@/content/field-stories";
import { asset } from "@/lib/site";
import styles from "./field-stories.module.css";
function ExperimentClip({ story }: { story: FieldStory }) {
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
        aria-label={story.title}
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
          aria-label={`${"Play clip"} — ${story.title}`}
        >
          <span aria-hidden="true">▷</span>
          Play clip
        </button>
      )}
      <p id={`clip-description-${story.id}`} className="sr-only">
        {story.clipDescription}
      </p>
      {failed && (
        <p role="status" className={styles.error}>
          The clip could not play. Try again.
        </p>
      )}
    </div>
  );
}

export function FieldStories() {
  const [selected, setSelected] = useState(0);
  const story = fieldStories[selected];
  return (
    <section className={styles.showcase} aria-labelledby="field-heading">
      <h2 id="field-heading">Through the robot’s eyes.</h2>
      <div className={styles.storyLayout}>
        <ExperimentClip key={story.id} story={story} />
        <div className={styles.conversation} id="field-story" aria-live="polite">
          <span className={styles.speaker}>
            You <span aria-hidden="true">↓</span>
          </span>
          <p className={styles.instruction}>{story.instruction}</p>
          <span className={styles.replySpeaker}>
            Voltron <span aria-hidden="true">↗</span>
          </span>
          <blockquote>{story.result}</blockquote>
        </div>
      </div>
      <div className={styles.storySelector} role="group" aria-label="Real-robot tasks">
        {fieldStories.map((item, index) => (
          <button
            key={item.id}
            aria-pressed={selected === index}
            aria-controls="field-story"
            onClick={() => setSelected(index)}
          >
            <Image src={asset(item.image)} alt="" width={120} height={90} sizes="120px" />
            <span>{item.title}</span>
            <b aria-hidden="true">↗</b>
          </button>
        ))}
      </div>
    </section>
  );
}

export function ViewpointTrace() {
  return (
    <section className={styles.trace} aria-labelledby="viewpoint-heading">
      <h2 id="viewpoint-heading">A second viewpoint</h2>
      <p className={styles.traceTask}>Count the tissue packs on Table A without moving them.</p>
      <div className={styles.frames}>
        {viewpointFrames.map((frame) => (
          <figure key={frame.image}>
            <Image
              src={asset(frame.image)}
              alt={frame.alt}
              width={960}
              height={540}
              sizes="(max-width: 700px) 89vw, 30vw"
            />
            <figcaption>
              <span>{frame.actor}</span>
              <strong>{frame.title}</strong>
              <p>{frame.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className={styles.traceText}>ASR-01 · Real-robot trial RR1-T4L-N2-01-F</p>
    </section>
  );
}
