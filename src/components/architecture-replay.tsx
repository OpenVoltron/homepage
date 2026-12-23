"use client";

import { useEffect, useRef, useState } from "react";
import { replayRoles, transportChapters } from "@/content/architecture-examples";
import { asset } from "@/lib/site";
import styles from "./architecture-replay.module.css";

export function TransportReplay() {
  const player = useRef<HTMLVideoElement>(null);
  const timeline = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  const chapter = transportChapters[active];
  const activities: Partial<Record<(typeof replayRoles)[number], string>> = chapter.roles;
  const video = asset("/media/table-b-demo.mp4");

  function sync(time: number) {
    const frame = Math.round(time * 30);
    const next = transportChapters.findIndex((entry) => entry.frame > frame);
    setActive(next === -1 ? transportChapters.length - 1 : Math.max(0, next - 1));
  }

  useEffect(() => {
    const scroller = timeline.current;
    const selected = scroller?.querySelector("button[aria-current]");
    const label = scroller?.querySelector("th");
    if (!scroller || !selected || !label || scroller.matches(":focus-within")) return;
    const bounds = scroller.getBoundingClientRect();
    const button = selected.getBoundingClientRect();
    const leftEdge = bounds.left + label.getBoundingClientRect().width;
    if (button.left < leftEdge) scroller.scrollLeft += button.left - leftEdge - 7;
    else if (button.right > bounds.right) scroller.scrollLeft += button.right - bounds.right + 7;
  }, [active]);

  function seek(index: number) {
    if (!player.current) return;
    player.current.currentTime = transportChapters[index].frame / 30;
    setActive(index);
  }

  return (
    <section className={styles.replay} aria-labelledby="transport-title">
      <h2 id="transport-title">Inside a real-world task</h2>
      <p className={styles.task}>
        When Table A has two tissue packs, move one to Table B and report what happened with a
        photo.
      </p>
      <div className={styles.replayLayout}>
        <figure className={styles.video}>
          <video
            ref={player}
            id="transport-video"
            src={video}
            poster={asset("/media/table-b-poster.jpg")}
            width={1280}
            height={720}
            controls
            playsInline
            muted
            preload="metadata"
            aria-label="Cross-table transport on ASR-01"
            aria-describedby="transport-caption"
            onTimeUpdate={(event) => sync(event.currentTarget.currentTime)}
            onSeeked={(event) => sync(event.currentTarget.currentTime)}
            onError={() => setFailed(true)}
          />
          <figcaption id="transport-caption">
            ASR-01 · Edited replay of the trial in Figure 2
          </figcaption>
          {failed && (
            <p role="status">
              Playback failed. <a href={video}>Open the video file</a>
            </p>
          )}
        </figure>
        <div id="transport-detail" className={styles.stage} aria-live="off">
          <h3>{chapter.title}</h3>
          <p>{chapter.detail}</p>
          <dl className={styles.evidence}>
            <div>
              <dt>Responsible agent</dt>
              <dd>{chapter.owner}</dd>
            </div>
            <div>
              <dt>Evidence</dt>
              <dd>{chapter.check}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div
        ref={timeline}
        className={styles.timeline}
        role="region"
        aria-label="Transport collaboration timeline"
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">Role</th>
              {transportChapters.map((entry, index) => (
                <th scope="col" key={entry.frame} data-current={active === index}>
                  <button
                    type="button"
                    className={styles.chapterButton}
                    aria-current={active === index ? "step" : undefined}
                    aria-controls="transport-video transport-detail"
                    onClick={() => seek(index)}
                  >
                    <small>0:{String(Math.floor(entry.frame / 30)).padStart(2, "0")}</small>
                    {entry.title}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {replayRoles.map((role) => (
              <tr key={role}>
                <th scope="row">{role}</th>
                {transportChapters.map((entry, index) => {
                  const activity = (entry.roles as typeof activities)[role];
                  return (
                    <td key={entry.frame} data-current={active === index} title={activity}>
                      {activity && (
                        <span className={styles.activityBar}>
                          <span className="sr-only">{activity}</span>
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <dl className={styles.activities} aria-label="Roles in the current stage">
        {replayRoles.map(
          (role) =>
            activities[role] && (
              <div key={role}>
                <dt>{role}</dt>
                <dd>{activities[role]}</dd>
              </div>
            ),
        )}
      </dl>
    </section>
  );
}
