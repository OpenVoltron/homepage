"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { fieldStories, viewpointChapters, type FieldStory } from "@/content/field-stories";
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
  const player = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [playbackError, setPlaybackError] = useState(false);

  function syncChapter(time: number) {
    const next = viewpointChapters.findIndex((chapter) => chapter.start > time);
    setActive(next === -1 ? viewpointChapters.length - 1 : Math.max(0, next - 1));
  }

  async function playChapter(start: number) {
    const video = player.current;
    if (!video) return;
    video.currentTime = start;
    try {
      await video.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setPlaybackError(true);
    }
  }

  return (
    <section className={styles.trace} aria-labelledby="viewpoint-heading">
      <h2 id="viewpoint-heading">A second viewpoint</h2>
      <p className={styles.traceTask}>Count the tissue packs on Table A without moving them.</p>
      <div className={styles.replayLayout}>
        <figure className={styles.replay}>
          <video
            ref={player}
            id="viewpoint-video"
            src={asset("/media/viewpoint-assistance.mp4")}
            controls
            playsInline
            muted
            preload="metadata"
            width={960}
            height={630}
            poster={asset("/media/tissues-obstructed.webp")}
            aria-label="Head-camera replay of the viewpoint handoff"
            aria-describedby="viewpoint-chapters"
            onTimeUpdate={(e) => syncChapter(e.currentTarget.currentTime)}
            onSeeked={(e) => syncChapter(e.currentTarget.currentTime)}
            onPlaying={() => setPlaybackError(false)}
            onError={() => setPlaybackError(true)}
          />
          <figcaption>
            <span>ASR-01 · RR1-T4L-N2-01-F</span>
            <span>Continuous footage · 4× speed</span>
          </figcaption>
          {playbackError && (
            <p role="status">
              Playback failed.{" "}
              <a href={asset("/media/viewpoint-assistance.mp4")}>Open the video file</a>
            </p>
          )}
        </figure>
        <ol id="viewpoint-chapters" className={styles.chapters} aria-label="Replay chapters">
          {viewpointChapters.map((chapter, index) => (
            <li key={chapter.start}>
              <button
                type="button"
                aria-controls="viewpoint-video"
                aria-current={active === index ? "step" : undefined}
                onClick={() => playChapter(chapter.start)}
              >
                <span className={styles.chapterHead}>
                  <span>{chapter.actor}</span>
                  <time dateTime={`PT${chapter.start}S`}>
                    0:{String(Math.floor(chapter.start)).padStart(2, "0")}
                  </time>
                </span>
                <strong>{chapter.title}</strong>
                <span className={styles.chapterCopy}>{chapter.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
