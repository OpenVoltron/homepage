"use client";

import type { BottleTask, StageId } from "@/content/architecture";
import styles from "./contract-art.module.css";
import type { ReactNode } from "react";
import { BrainMesh, BrainOutline } from "./agent-glyph";
// Authored scene geometry: the blue target and orange protected bottle retain
// their roles from the simulation; these drawings are protocol illustrations.
export function Bottle({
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
export function Table() {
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
export function Room() {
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
export function RobotBody() {
  return (
    <g>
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
      <path
        d="M-9-83 -19-56 -12-40"
        fill="none"
        stroke="var(--art-wood)"
        strokeWidth="8"
        strokeLinejoin="round"
      />
    </g>
  );
}
export function ReachingArm({
  handX = 52,
  handY = -57,
  elbowX = 36,
  elbowY = -58,
  open = false,
}: {
  handX?: number;
  handY?: number;
  elbowX?: number;
  elbowY?: number;
  open?: boolean;
}) {
  const spread = open ? 13 : 6;
  return (
    <g>
      <path
        d={`M12 -83 L${elbowX} ${elbowY} L${handX - 13} ${handY}`}
        fill="none"
        stroke="var(--art-line)"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <circle cx={elbowX} cy={elbowY} r="5" fill="var(--art-ochre)" />
      <path
        d={`M${handX - 14} ${handY} l6 -${spread} h12 M${handX - 14} ${handY} l6 ${spread} h12`}
        stroke="var(--art-charcoal)"
        strokeWidth="3.5"
        fill="none"
      />
    </g>
  );
}
function IdentifyScene({ stage }: { stage: StageId }) {
  const hidden = stage === "dispatch";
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
      {stage === "execute" && (
        <g stroke="var(--art-blue)" strokeWidth="2" fill="none">
          <path d="M323 150v-22h23m49 0h23v22M323 270v23h23m49 0h23v-23" />
          <path d="M446 197c14-30 45-31 59-2-14 30-45 31-59 2Z" />
          <circle cx="475" cy="196" r="9" />
        </g>
      )}
    </>
  );
}
function CarryScene({ stage }: { stage: StageId }) {
  const x = stage === "dispatch" ? 115 : stage === "execute" ? 227 : 340;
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
        <Bottle x={52} y={-27} scale={0.48} />
        <RobotBody />
        <ReachingArm />
      </g>
    </>
  );
}
function PlaceScene({ stage }: { stage: StageId }) {
  // The hand coordinates are local to the same mobile robot used for transport.
  const pose = {
    dispatch: { handX: 45, handY: -105, elbowX: 31, elbowY: -91 },
    execute: { handX: 82, handY: -87, elbowX: 49, elbowY: -100 },
    report: { handX: 61, handY: -82, elbowX: 36, elbowY: -92 },
    success: { handX: 46, handY: -77, elbowX: 31, elbowY: -66 },
    return: { handX: 36, handY: -68, elbowX: 26, elbowY: -56 },
  }[stage];
  const released = stage !== "dispatch" && stage !== "execute";
  const robotTransform = "translate(244 312) scale(1.32)";
  return (
    <>
      <Room />
      <g transform={robotTransform}>
        <RobotBody />
      </g>
      <Table />
      <g transform={robotTransform}>
        <Bottle x={released ? 82 : pose.handX} y={released ? -48 : pose.handY + 29} scale={0.48} />
        <ReachingArm {...pose} open={released} />
      </g>
      {stage === "execute" && (
        <path d="M389 205v32m-7-8 7 8 7-8" fill="none" stroke="var(--art-blue)" strokeWidth="3" />
      )}
    </>
  );
}

const details: Record<BottleTask, [string, string]> = {
  identify: ["324 120 94 112", "285 218 168 89"],
  carry: ["340 183 95 110", "349 184 240 119"],
  place: ["254 165 75 85", "316 197 81 76"],
};
const descriptions: Record<BottleTask, Record<StageId, string>> = {
  identify: {
    dispatch: "Two bottles on the source table, with the blue marking partly hidden.",
    execute: "Vision frames the blue marker in its camera view.",
    report: "Vision submits a framed observation of the bottle and tabletop.",
    success: "Two enlargements verify the blue marking and its position on the table.",
    return: "The closed identification record travels back to Brain.",
  },
  carry: {
    dispatch: "The robot holds the blue bottle at the start of the route.",
    execute: "The robot carries the bottle along the route toward the coffee table.",
    report: "The arrival report shows the robot beside the table, still holding the bottle.",
    success: "Two detail views verify the held bottle and arrival beside the table.",
    return: "Brain receives the completed transport record with the bottle still held.",
  },
  place: {
    dispatch: "The mobile humanoid holds the blue bottle beside the table.",
    execute: "The same robot extends its arm and lowers the bottle toward the tabletop.",
    report: "The report shows the open hand withdrawing from the supported bottle.",
    success:
      "The robot retracts its hand. Enlargements show the open gripper and the base of the blue bottle resting on the tabletop.",
    return: "The robot rests its arm as the verified placement record returns to Brain.",
  },
};

// The last three steps change how the physical evidence is presented: an
// observation in the report, two inspected details, then the returned record.
function EvidenceFrame({
  stage,
  task,
  children,
}: {
  stage: StageId;
  task: BottleTask;
  children: ReactNode;
}) {
  const paper = "var(--art-cream)",
    ink = "var(--art-line)",
    blue = "var(--art-blue)";
  if (stage === "report")
    return (
      <g>
        <path d="M53 36h514v316H53z" fill="var(--art-wood)" opacity=".34" />
        <path d="M42 25h514v316H42z" fill={paper} stroke={ink} strokeWidth="2" />
        <svg
          x="56"
          y="36"
          width="486"
          height="267"
          viewBox="20 24 582 355"
          preserveAspectRatio="xMidYMid slice"
        >
          {children}
        </svg>
        <path d="M64 321h74m12 0h30" stroke={blue} strokeWidth="4" />
        <path d="M499 318h25m-8-7 8 7-8 7" stroke={blue} strokeWidth="3" fill="none" />
      </g>
    );
  if (stage === "success")
    return (
      <g>
        <svg x="8" y="58" width="356" height="269" viewBox="20 12 585 380">
          {children}
        </svg>
        {details[task].map((box, index) => {
          const y = 22 + index * 165;
          return (
            <g key={box}>
              <path d={`M357 196 L381 ${y + 73} H399`} stroke={blue} strokeWidth="2" fill="none" />
              <rect
                x="392"
                y={y}
                width="211"
                height="147"
                rx="4"
                fill={paper}
                stroke={ink}
                strokeWidth="2"
              />
              <svg
                x="398"
                y={y + 6}
                width="199"
                height="135"
                viewBox={box}
                preserveAspectRatio="xMidYMid slice"
              >
                {children}
              </svg>
              <circle cx="583" cy={y + 18} r="13" fill={paper} stroke={ink} />
              <path d={`m576 ${y + 18} 5 5 9-11`} stroke={ink} strokeWidth="2.8" fill="none" />
            </g>
          );
        })}
      </g>
    );
  if (stage === "return")
    return (
      <g>
        <path d="m48 91 289-15 12 211-289 15z" fill="var(--art-wood)" stroke={ink} />
        <rect x="60" y="62" width="312" height="216" fill={paper} stroke={ink} strokeWidth="2" />
        <svg x="68" y="70" width="296" height="184" viewBox="20 12 585 380">
          {children}
        </svg>
        <path
          d="M80 265h57m9 0h25M380 171h64m-13-10 13 10-13 10"
          fill="none"
          stroke={blue}
          strokeWidth="3"
        />
        <g transform="translate(437 106) scale(1.55)" fill="none" stroke={ink} strokeWidth="1.4">
          <BrainOutline />
          <BrainMesh />
        </g>
      </g>
    );
  return <>{children}</>;
}

export function BottleScene({ task, stage }: { task: BottleTask; stage: StageId }) {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 620 400"
      role="img"
      aria-label={`Illustrated ${task}: ${descriptions[task][stage]}`}
      data-scene={task}
      data-stage={stage}
    >
      <EvidenceFrame stage={stage} task={task}>
        {task === "identify" ? (
          <IdentifyScene stage={stage} />
        ) : task === "carry" ? (
          <CarryScene stage={stage} />
        ) : (
          <PlaceScene stage={stage} />
        )}
      </EvidenceFrame>
    </svg>
  );
}

export function BottleTarget({ task }: { task: BottleTask }) {
  return (
    <svg
      className={styles.target}
      viewBox="0 0 420 240"
      role="img"
      aria-label={
        task === "place"
          ? "Place the blue-marked bottle on the coffee table."
          : "Blue-marked bottle and coffee table; orange-marked bottle stays in place."
      }
    >
      <path d="m22 47 217-29 157 89-207 106L22 173Z" fill="var(--art-wall)" />
      <circle cx="297" cy="68" r="42" fill="var(--art-ochre)" opacity=".6" />
      <path d="m22 173 167 40 207-106-52 125-272-8Z" fill="var(--art-floor)" />
      <g transform="translate(130 39) scale(.47)">
        <Table />
      </g>
      <Bottle x={126} y={185} scale={1.26} />
      {task !== "place" && (
        <>
          <path d="m17 207 40-12 34 14-42 15Z" fill="var(--art-wood)" />
          <Bottle x={51} y={207} scale={0.56} orange />
        </>
      )}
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
