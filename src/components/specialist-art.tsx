import type { ReactNode } from "react";
import type { SkillArt, ToolIcon } from "@/content/specialist-capabilities";

const marks: Record<ToolIcon, string> = {
  camera: "M2 7h5l2-3h5l2 3h4v11H2z M15 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  detect: "M3 8V3h5m6 0h5v5m0 6v5h-5m-6 0H3v-5m4-6h8v7H7z",
  mask: "M3 16l3-9 7-4 5 4 1 7-8 5z M8 8l-2 6m7-9-5 12m8-10-5 10",
  geometry: "M2 7l9-5 9 5v10l-9 4-9-4z M2 7l9 5 9-5m-9 5v9",
  route: "M3 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0m4 0h6c4 0 4-6 0-6h-2c-3 0-3-5 0-5h7m-3-3 3 3-3 3",
  target: "M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm-6-9v5m0 8v5M2 11h5m8 0h5",
  map: "M2 5l6-2 6 3 6-2v13l-6 2-6-3-6 2z M8 3v13m6-10v13",
  move: "M2 11h17m-6-6 6 6-6 6",
  turn: "M4 18v-4a7 7 0 0 1 7-7h8m-5-5 5 5-5 5",
  eye: "M1 11Q11-2 21 11 11 24 1 11z M14 11a3 3 0 1 1-6 0 3 3 0 1 1 6 0z",
  memory: "M2 7l9-5 9 5-9 5z M2 12l9 5 9-5M2 16l9 5 9-5",
  plan: "M3 4h3v3H3zm6 1h10M3 11h3v3H3zm6 1h10M3 19h16",
  check: "M3 11l5 5L19 5",
  stop: "M5 3h12l3 3v10l-4 4H6l-4-4V6z M7 11h8",
  recover: "M3 10a8 8 0 1 1 2 7M3 4v6h6",
  arm: "M2 19h10M6 18l2-8 7-6 3 3-7 6-2 5m6-14 2-2 4 3-1 4",
  grip: "M7 2v6l-4 4v4l5 3m7-17v6l4 4v4l-5 3M8 7h6",
  switch: "M11 2v8m-5-5a8 8 0 1 0 10 0",
  wait: "M3 3h16M3 19h16M6 3c0 5 2 6 5 8-3 2-5 3-5 8m10 0c0-4-2-6-5-8 3-2 5-4 5-8",
};
export function ToolMark({ icon }: { icon: ToolIcon }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 22"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={marks[icon]} />
    </svg>
  );
}

const bottle = <path d="M41 16h8v7l4 7v16H37V30l4-7z" fill="var(--blue-fill)" />;
const scenes: Record<SkillArt, ReactNode> = {
  inspection: (
    <>
      {bottle}
      <path d="M30 22v-9h9m13 0h9v9m0 18v10h-9m-13 0h-9V40" />
      <path d="M26 34h39" stroke="var(--blue)" strokeDasharray="2 3" />
    </>
  ),
  route: (
    <>
      <path d="M10 49V12h23v14h20V12h24v37H57v-9H32v9z" fill="var(--olive-fill)" />
      <path d="M18 38V20h8v13h36V21h7" strokeDasharray="3 3" />
      <circle cx="18" cy="38" r="3" fill="currentColor" />
      <path d="m66 17 5 4-5 4" />
    </>
  ),
  search: (
    <>
      <path d="M13 47V13h22m12 0h27v34H54m-12 0H13m44-34v10M13 33h12" />
      <path d="m31 37 26-17 7 14z" fill="var(--olive-fill)" />
      <circle cx="31" cy="37" r="4" />
      <path d="m20 42 8-4" strokeDasharray="2 3" />
    </>
  ),
  motion: (
    <>
      <path d="M12 43h60" strokeDasharray="2 4" />
      <rect x="17" y="27" width="22" height="12" rx="3" fill="var(--olive-fill)" />
      <circle cx="22" cy="41" r="3" />
      <circle cx="34" cy="41" r="3" />
      <path d="M43 32h28m-7-6 7 6-7 6M21 22q4-14 19-10m-4-4 5 4-6 3" />
    </>
  ),
  recovery: (
    <>
      <path d="M11 45h65" />
      <path d="m44 44 8-19 13 19z" fill="var(--rust-fill)" />
      <rect x="15" y="34" width="17" height="9" rx="2" fill="var(--olive-fill)" />
      <path d="M23 29V20q0-6 7-6h28m-6-5 6 5-6 5" strokeDasharray="4 3" />
    </>
  ),
  grasp: (
    <>
      {bottle}
      <path d="M26 10v15l-4 9 9 5 4-6m28-23v15l4 9-9 5-4-6" stroke="var(--rust)" strokeWidth="3" />
      <path d="M28 50h36" />
    </>
  ),
  place: (
    <>
      <path d="M14 45h60v5H14zm6 5v5m47-5v5" fill="var(--ochre-fill)" />
      <path d="M38 19h15v18H38z" fill="var(--blue-fill)" />
      <path d="M32 8v11l-6 6 6 5m27-22v11l6 6-6 5M45 37v6m-3-3 3 3 3-3" />
    </>
  ),
  toggle: (
    <>
      <path d="M53 13h18v35H53z" fill="var(--ochre-fill)" />
      <circle cx="61" cy="29" r="5" />
      <path d="m11 44 12-17 22-1 10 3-10 3H29l-8 15z" fill="var(--rust-fill)" />
      <path d="m45 14 3 6m-11-2 5 4" />
    </>
  ),
  arm: (
    <>
      <path d="M12 46h24v5H12zM20 46l8-21 18-12 5 6-17 12-6 15z" fill="var(--rust-fill)" />
      <circle cx="31" cy="28" r="4" />
      <path d="m48 16 10 8-4 7m4-7 6 2-1 8M47 42h23m-4-4 4 4-4 4" />
    </>
  ),
};

export function SkillIllustration({ art }: { art: SkillArt }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 60"
      width="88"
      height="60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {scenes[art]}
    </svg>
  );
}
