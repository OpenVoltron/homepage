import type { ReactNode } from "react";
import type { tasks } from "@/content/benchmark";
import { Bottle, ReachingArm, RobotBody, Room, Table } from "./bottle-scene";
import styles from "./contract-art.module.css";

type TaskId = (typeof tasks)[number]["id"];

function Robot({
  x,
  y,
  scale = 1,
  reaching = false,
  bottle = false,
}: {
  x: number;
  y: number;
  scale?: number;
  reaching?: boolean;
  bottle?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <RobotBody />
      {bottle && <Bottle x={62} y={-44} scale={0.42} />}
      <ReachingArm
        handX={reaching || bottle ? 62 : 32}
        handY={reaching || bottle ? -67 : -48}
        open={reaching}
      />
    </g>
  );
}

// Coordinates refer to the centre of the tabletop, shared with the contract comic.
function CoffeeTable({ x, y, scale = 0.55 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-350 -250)`}>
      <Table />
    </g>
  );
}

function TissuePack({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke="var(--art-line)"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="m-25-15 20-8 31 7-18 10Z" fill="var(--art-cream)" />
      <path d="m-25-15 33 9v13l-33-9Z" fill="var(--art-blue)" />
      <path d="m8-6 18-10v13L8 7Z" fill="var(--art-sky)" />
      <path d="m-8-16-7-17 11 3 8-5 4 18Z" fill="var(--art-cream)" />
    </g>
  );
}

function Fan() {
  return (
    <g transform="translate(306 164)">
      <ellipse cx="7" cy="88" rx="47" ry="10" fill="var(--art-charcoal)" opacity=".15" />
      <path d="M-4 22h10v55l19 5v7l-53 2v-8l24-7Z" fill="var(--art-charcoal)" />
      <ellipse rx="42" ry="46" fill="var(--art-cream)" stroke="var(--art-line)" strokeWidth="3" />
      {[0, 120, 240].map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d="M-4-5Q-24-43-4-39Q18-36 8-12L2-3Z"
          fill="var(--art-blue)"
        />
      ))}
      <ellipse rx="34" ry="38" fill="none" stroke="var(--art-line)" opacity=".48" />
      <circle r="7" fill="var(--art-charcoal)" />
    </g>
  );
}

function Destination({ letter, x, y }: { letter: string; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M-22-25h44v41h-44Z"
        fill="var(--art-cream)"
        stroke="var(--art-line)"
        strokeWidth="2"
      />
      <text
        textAnchor="middle"
        y="7"
        fontSize="31"
        fontFamily="Georgia,serif"
        fill="var(--art-charcoal)"
      >
        {letter}
      </text>
    </g>
  );
}

const illustrations: Record<TaskId, { description: string; before: ReactNode; after: ReactNode }> =
  {
    T1: {
      description:
        "The robot searches an empty room, then photographs the fan it finds in the next room.",
      before: (
        <>
          <Room />
          <path d="m244 47 94-5v186l-94 18Z" fill="var(--art-charcoal)" />
          <path d="m249 54 65 14v151l-65 21Z" fill="var(--art-wood)" />
          <circle cx="300" cy="150" r="3" fill="var(--art-ochre)" />
          <CoffeeTable x={126} y={272} scale={0.46} />
          <Robot x={244} y={309} scale={0.86} />
        </>
      ),
      after: (
        <>
          <Room />
          <CoffeeTable x={305} y={250} scale={0.65} />
          <Fan />
          <Robot x={147} y={305} scale={0.82} />
          <path
            d="M252 145v-37h30m51 0h29v37m0 84v33h-27m-53 0h-30v-33"
            fill="none"
            stroke="var(--art-blue)"
            strokeWidth="4"
          />
        </>
      ),
    },
    T2: {
      description:
        "The robot counts two tissue packs on the source table. After the transfer, each table holds one pack.",
      before: (
        <>
          <Room />
          <CoffeeTable x={263} y={253} scale={0.72} />
          <TissuePack x={236} y={247} />
          <TissuePack x={296} y={251} />
          <Robot x={133} y={307} scale={0.83} />
        </>
      ),
      after: (
        <>
          <Room />
          <CoffeeTable x={137} y={237} scale={0.43} />
          <TissuePack x={137} y={231} />
          <CoffeeTable x={335} y={277} scale={0.47} />
          <TissuePack x={330} y={272} />
          <Robot x={253} y={321} scale={0.88} reaching />
        </>
      ),
    },
    T3: {
      description:
        "A digital delivery order specifies table B. The robot carries the blue bottle there.",
      before: (
        <>
          <Room />
          <CoffeeTable x={235} y={261} scale={0.85} />
          <g transform="translate(179 134) skewY(-5)">
            <path d="M0 0h118v95H0Z" fill="var(--art-charcoal)" />
            <path d="M6 7h106v79H6Z" fill="var(--art-cream)" />
            <path d="M17 20h57m-57 13h37m-37 14h26" stroke="var(--art-wood)" strokeWidth="4" />
            <Destination letter="B" x={83} y={59} />
            <path d="M0 95h118l22 18H17Z" fill="var(--art-blue)" stroke="var(--art-line)" />
          </g>
          <Bottle x={160} y={261} scale={0.5} />
        </>
      ),
      after: (
        <>
          <Room />
          <Destination letter="B" x={318} y={127} />
          <CoffeeTable x={308} y={253} scale={0.65} />
          <Robot x={200} y={306} scale={0.94} bottle />
        </>
      ),
    },
    T4: {
      description:
        "While the robot carries a bottle toward A, the user redirects it to B. The robot follows the new instruction with the bottle still in hand.",
      before: (
        <>
          <Room />
          <Destination letter="A" x={321} y={142} />
          <CoffeeTable x={321} y={239} scale={0.49} />
          <Robot x={161} y={318} bottle />
          <g transform="translate(171 98)">
            <path
              d="M-44-30h102v51H5L-12 36l4-15h-36Z"
              fill="var(--art-cream)"
              stroke="var(--art-line)"
              strokeWidth="2"
            />
            <path
              d="M-27-4h35m-9-8 10 8-10 8"
              stroke="var(--art-rust)"
              fill="none"
              strokeWidth="3"
            />
            <text x="20" y="9" fontSize="32" fontFamily="Georgia,serif" fill="var(--art-charcoal)">
              B
            </text>
          </g>
        </>
      ),
      after: (
        <>
          <Room />
          <Destination letter="B" x={301} y={131} />
          <CoffeeTable x={308} y={242} scale={0.52} />
          <path
            d="M88 289q56 74 137 25"
            fill="none"
            stroke="var(--art-blue)"
            strokeWidth="3"
            strokeDasharray="7 6"
          />
          <Robot x={240} y={300} scale={0.9} bottle />
        </>
      ),
    },
    T5: {
      description:
        "An earlier observation records the blue bottle on the left table. Returning to the same room, the robot sees it on the right table.",
      before: <BottleLocation earlier />,
      after: <BottleLocation earlier={false} />,
    },
  };

function BottleLocation({ earlier }: { earlier: boolean }) {
  return (
    <>
      <Room />
      <CoffeeTable x={155} y={241} scale={0.49} />
      <CoffeeTable x={333} y={265} scale={0.49} />
      <Bottle x={earlier ? 154 : 332} y={earlier ? 243 : 265} scale={0.67} />
      {!earlier && <Robot x={219} y={319} scale={0.85} />}
    </>
  );
}

export function BenchmarkScene({ task }: { task: TaskId }) {
  const { before, after, description } = illustrations[task];
  return (
    <svg
      className={`${styles.scene} task-illustration`}
      viewBox="0 0 620 282"
      role="img"
      aria-label={description}
    >
      {[before, after].map((drawing, index) => (
        <g key={index} transform={`translate(${index * 312 + 3} 10)`}>
          <path d="M5 5h298v249H5Z" fill="var(--art-wood)" opacity=".32" />
          <rect
            width="298"
            height="249"
            fill="var(--art-cream)"
            stroke="var(--art-line)"
            strokeWidth="1.6"
          />
          <svg
            aria-hidden="true"
            x="6"
            y="6"
            width="286"
            height="237"
            viewBox="58 42 353 293"
            preserveAspectRatio="xMidYMid slice"
          >
            {drawing}
          </svg>
        </g>
      ))}
    </svg>
  );
}
