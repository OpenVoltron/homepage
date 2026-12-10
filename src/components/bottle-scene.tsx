"use client";

import type { BottleTask, StageId } from "@/content/architecture";
import { useText } from "./preferences";
import styles from "./contract-art.module.css";

type SceneState = "ready" | "working" | "incomplete" | "observed" | "done" | "blocked";

// Authored scene geometry: the blue target and orange protected bottle retain
// their roles from the simulation; these drawings are protocol illustrations.
function Bottle({
  x,
  y,
  scale = 1,
  orange = false,
  ghost = false,
}: {
  x: number;
  y: number;
  scale?: number;
  orange?: boolean;
  ghost?: boolean;
}) {
  const accent = orange ? "var(--art-orange)" : "var(--art-blue)";
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={ghost ? 0.28 : 1}>
      <path d="M-24 0 9-7 54 10 20 16Z" fill="var(--art-charcoal)" opacity=".12" />
      <path
        d="M-11-116 11-116 11-86 25-65 25-7Q0 5-25-7V-65L-11-86Z"
        fill="var(--art-cream)"
        stroke="var(--art-line)"
        strokeWidth="1.5"
      />
      <path d="M0-111 11-116 11-86 25-65 25-7 4-1Z" fill={accent} />
      <path d="M-11-86 0-73-25-52-25-65Z" fill={accent} />
      <path d="M-25-52 4-73 4-1-25-7Z" fill={accent} opacity=".55" />
      <path d="M-12-119 12-119 13-109-13-109Z" fill="var(--art-charcoal)" />
      <path d="M-14-91 13-94 17-76-18-73Z" fill={accent} stroke="var(--art-line)" strokeWidth="1" />
      <path d="M-17-48-7-57-7-18-17-13Z" fill="var(--art-cream)" opacity=".8" />
      <path
        d="M-24-7 4-1 25-7M4-73 25-65M-11-104-11-96"
        fill="none"
        stroke="var(--art-line)"
        strokeWidth="1.2"
      />
    </g>
  );
}

function Table() {
  return (
    <g>
      <path d="m200 267 15 1-8 97-11-2Z M495 267l14-5 6 86-11 5Z" fill="var(--art-charcoal)" />
      <path d="m332 302 17 1 9 78-14 7Z" fill="var(--art-charcoal)" />
      <path
        d="m177 240 186-52 174 59-188 65Z"
        fill="var(--art-ochre)"
        stroke="var(--art-line)"
        strokeWidth="1.6"
      />
      <path d="m177 240 172 72v12l-172-72Z" fill="var(--art-wood)" />
      <path d="m349 312 188-65v13l-188 64Z" fill="var(--art-charcoal)" />
      <path
        d="m205 239 145 57 158-49M232 234l61-18"
        fill="none"
        stroke="var(--art-cream)"
        strokeWidth="1.2"
        opacity=".6"
      />
    </g>
  );
}

function Room() {
  return (
    <g>
      <path d="M22 26 361 10 361 224 22 286Z" fill="var(--art-wall)" />
      <path d="M361 10 601 57 601 289 361 224Z" fill="var(--art-wall-side)" />
      <path d="M22 286 361 224 601 289 563 385 80 386Z" fill="var(--art-floor)" />
      <path
        d="m361 10 0 214-339 62M361 224l240 65"
        stroke="var(--art-line)"
        opacity=".35"
        fill="none"
      />
      <path d="m67 58 132-8-1 131-131 24Z" fill="var(--art-cream)" />
      <path d="m76 67 114-7v112l-114 20Z" fill="var(--art-sky)" />
      <path d="m76 157 49-56 32 32 33-11v50L76 192Z" fill="var(--art-olive)" opacity=".7" />
      <path d="m76 157 49-56 1 81Z" fill="var(--art-charcoal)" opacity=".15" />
      <path d="m132 63 0 118M76 133l114-12" stroke="var(--art-cream)" strokeWidth="5" />
      <path d="m426 61 114 24v82l-114-25Z" fill="var(--art-rust)" />
      <path d="m438 72 28 7 58 76-37-8Z" fill="var(--art-cream)" />
      <circle cx="502" cy="107" r="15" fill="var(--art-ochre)" />
      <path
        d="m60 322 104-19M413 341l132 30M386 252l-69 124"
        stroke="var(--art-line)"
        opacity=".18"
      />
    </g>
  );
}

function Arm({ released, blocked = false }: { released: boolean; blocked?: boolean }) {
  return (
    <g>
      <path d="M50 339 107 316 148 335 96 359Z" fill="var(--art-charcoal)" opacity=".15" />
      <path d="m54 318 1-45 36-15 41 24-9 51-35 12Z" fill="var(--art-charcoal)" />
      <path
        d="m55 273 36-15 41 24-41 17Z"
        fill="var(--art-cream)"
        stroke="var(--art-line)"
        strokeWidth="2"
      />
      <path
        d={released ? "M87 280 127 169 181 208 144 294Z" : "M87 280 146 129 186 154 136 292Z"}
        fill="var(--art-cream)"
        stroke="var(--art-line)"
        strokeWidth="2"
      />
      <path
        d={released ? "m127 169 54 39-11 25-52-38Z" : "m146 129 40 25-13 25-41-27Z"}
        fill="var(--art-blue)"
      />
      <path
        d={released ? "M155 195 240 137 260 161 173 221Z" : "M164 135 307 142 308 170 169 163Z"}
        fill="var(--art-cream)"
        stroke="var(--art-line)"
        strokeWidth="2"
      />
      <path
        d={released ? "M155 195 240 137 246 145 166 206Z" : "m164 135 143 7v8l-138-4Z"}
        fill="var(--art-wood)"
      />
      <circle cx="163" cy={released ? 207 : 150} r="19" fill="var(--art-charcoal)" />
      <circle cx="163" cy={released ? 207 : 150} r="8" fill="var(--art-ochre)" />
      <g transform={released ? "translate(255 150) rotate(-30)" : "translate(313 156)"}>
        <path d="M-12-16 10-16 15 15-12 15Z" fill="var(--art-charcoal)" />
        <path
          d={
            released ? "M10-12 34-26 46-16M13 12 36 31 47 21" : "M10-12 28-17 40-5M13 12 28 17 40 5"
          }
          fill="none"
          stroke="var(--art-line)"
          strokeWidth="6"
        />
      </g>
      {blocked && <path d="m245 108 21 21m0-21-21 21" stroke="var(--art-rust)" strokeWidth="4" />}
    </g>
  );
}

function IdentifyScene({ state }: { state: SceneState }) {
  const hidden = state === "incomplete" || state === "ready" || state === "blocked";
  return (
    <>
      <Room />
      <path
        d="m39 244 295-69 241 80-304 87Z"
        fill="var(--art-cream)"
        stroke="var(--art-line)"
        strokeWidth="1.5"
      />
      <path d="m39 244 232 98v47L39 289Z" fill="var(--art-wood)" />
      <path d="m271 342 304-87v52l-304 82Z" fill="var(--art-charcoal)" />
      <Bottle x={191} y={247} scale={0.84} orange />
      <Bottle x={370} y={275} scale={1.2} />
      {hidden && (
        <path
          d="m337 167 45-7 24 104-53 13Z"
          fill="var(--art-wall-side)"
          stroke="var(--art-line)"
          strokeWidth="1"
        />
      )}
      {!hidden && (
        <g stroke="var(--art-blue)" strokeWidth="2" fill="none">
          <path d="M323 150v-22h23m49 0h23v22M323 270v23h23m49 0h23v-23" />
          <path d="M446 197c14-30 45-31 59-2-14 30-45 31-59 2Z" />
          <circle cx="475" cy="196" r="9" />
        </g>
      )}
    </>
  );
}

function CarryScene({ state }: { state: SceneState }) {
  const arrived = state === "done" || state === "observed" || state === "incomplete";
  const x = arrived ? 340 : state === "working" ? 227 : 115;
  return (
    <>
      <Room />
      <path d="m31 232 110-32 80 34-113 38Z" fill="var(--art-cream)" stroke="var(--art-line)" />
      <path d="m31 232 77 40v49l-77-38Z" fill="var(--art-wood)" />
      <Bottle x={116} y={235} scale={0.55} orange />
      <g transform="translate(250 75) scale(.6)">
        <Table />
      </g>
      <path
        d="M116 333c79 32 160 28 242-46"
        stroke="var(--art-blue)"
        strokeWidth="2.5"
        strokeDasharray="6 7"
        fill="none"
      />
      <path d="m346 286 15-3-4 14" fill="none" stroke="var(--art-blue)" strokeWidth="2.5" />
      <g transform={`translate(${x} 295)`}>
        <ellipse cx="0" cy="17" rx="49" ry="15" fill="var(--art-charcoal)" opacity=".13" />
        <path
          d="m-35-18 30-12 39 16-33 18-36-12Z"
          fill="var(--art-cream)"
          stroke="var(--art-line)"
          strokeWidth="1.5"
        />
        <path d="m-35-8 36 12 33-18v20L1 23-35 9Z" fill="var(--art-charcoal)" />
        <path d="m-14-24 3-84 27 4 5 85Z" fill="var(--art-charcoal)" />
        <path d="m-11-108 27 4-3 42-26-4Z" fill="var(--art-cream)" />
        <path
          d="m-17-108-1-28 30-9 23 14-6 29Z"
          fill="var(--art-cream)"
          stroke="var(--art-line)"
          strokeWidth="1.5"
        />
        <path d="m12-145 23 14-6 29-18-9Z" fill="var(--art-blue)" />
        <circle cx="0" cy="-125" r="5" fill="var(--art-charcoal)" />
        <path d="M13-80 36-58 48-66" fill="none" stroke="var(--art-line)" strokeWidth="12" />
        <Bottle x={52} y={-27} scale={0.48} ghost={state === "incomplete"} />
      </g>
      {state === "blocked" && (
        <path d="m229 324 18-64 67 13-18 67Z" fill="var(--art-rust)" stroke="var(--art-line)" />
      )}
    </>
  );
}

function PlaceScene({ state }: { state: SceneState }) {
  const released = state === "done" || state === "observed";
  return (
    <>
      <Room />
      <Table />
      <ellipse cx="360" cy="249" rx="38" ry="11" fill="var(--art-blue)" opacity=".14" />
      <Bottle
        x={360}
        y={released || state === "ready" ? 250 : 221}
        scale={0.95}
        ghost={state === "ready"}
      />
      <Arm released={released || state === "ready"} blocked={state === "blocked"} />
      {released && (
        <g fill="none" stroke="var(--art-olive)" strokeWidth="2">
          <path d="m327 258 33 10 34-11M347 285l9 9 18-21" />
        </g>
      )}
      {state === "incomplete" && (
        <path d="m398 207 14 14m0-14-14 14" stroke="var(--art-rust)" strokeWidth="2.5" />
      )}
    </>
  );
}

function sceneState(stage: StageId): SceneState {
  if (["success", "return", "report", "resume", "childReturn"].includes(stage)) return "done";
  if (["missing", "continue"].includes(stage)) return "incomplete";
  if (["fault", "exhausted", "escalate"].includes(stage)) return "blocked";
  if (stage === "observe") return "observed";
  if (stage === "dispatch") return "ready";
  return "working";
}

export function BottleScene({ task, stage }: { task: BottleTask; stage: StageId }) {
  const t = useText();
  const state =
    task === "place" && ["request", "child"].includes(stage) ? "observed" : sceneState(stage);
  const description =
    task === "identify"
      ? t(
          "Illustrated bottle inspection: distinguish the blue target from the orange protected bottle.",
          "瓶子辨识插画：区分蓝色目标瓶与橙色保护瓶。",
        )
      : task === "carry"
        ? t(
            "Illustrated transport: a robot carries the blue bottle toward the coffee table.",
            "持瓶搬运插画：机器人将蓝色瓶子搬运到茶几前。",
          )
        : t(
            "Illustrated placement: the gripper, blue bottle and coffee table show the current release state.",
            "瓶子放置插画：夹爪、蓝色瓶子与茶几呈现当前释放状态。",
          );
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 620 400"
      role="img"
      aria-label={description}
      data-scene={task}
      data-state={state}
    >
      {task === "identify" ? (
        <IdentifyScene state={state} />
      ) : task === "carry" ? (
        <CarryScene state={state} />
      ) : (
        <PlaceScene state={state} />
      )}
    </svg>
  );
}

export function BottleTarget({ task }: { task: BottleTask }) {
  const t = useText();
  return (
    <svg
      className={styles.target}
      viewBox="0 0 420 240"
      role="img"
      aria-label={t(
        "Blue-marked bottle and coffee table; orange-marked bottle stays in place.",
        "蓝色标记瓶与茶几，橙色标记瓶保持原位。",
      )}
    >
      <path d="m22 47 217-29 157 89-207 106L22 173Z" fill="var(--art-wall)" />
      <circle cx="297" cy="68" r="42" fill="var(--art-ochre)" opacity=".6" />
      <path d="m22 173 167 40 207-106-52 125-272-8Z" fill="var(--art-floor)" />
      <g transform="translate(130 39) scale(.47)">
        <Table />
      </g>
      <Bottle x={126} y={185} scale={1.26} />
      <path d="m17 207 40-12 34 14-42 15Z" fill="var(--art-wood)" />
      <Bottle x={51} y={207} scale={0.56} orange />
      <path
        d={
          task === "identify"
            ? "M86 37H68v30m102-30h18v30M68 164v30h18m102-30v30h-18"
            : "M170 149c40-36 77-36 111-9l-2-15m2 15-16-1"
        }
        fill="none"
        stroke="var(--art-blue)"
        strokeWidth="1.8"
      />
    </svg>
  );
}
