import type { AgentId } from "@/content/architecture";

export function BrainOutline() {
  return <path d="M18 59 12 29 38 9 66 22 61 57 40 72Z" fill="var(--ochre-fill)" />;
}

export function BrainMesh() {
  return <path d="m38 9 2 63M12 29l49 28M18 59l48-37" />;
}

export function ProjectMark() {
  return (
    <svg viewBox="6 4 66 74" fill="none" className="agent-glyph">
      <BrainOutline />
      <BrainMesh />
      <g
        fill="var(--mark-sclera, #fbf8f1)"
        stroke="var(--mark-ink, #302c27)"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M21.6 39.7 15.5 46 25.9 41.6ZM27.5 42.1 23.2 50.3 31.7 43.8ZM33.1 43.8 31.4 53.4 37.3 44.3ZM40.6 44 43.3 52.9 44.8 43.1ZM46.1 42.6 51.9 50.4 49.9 41ZM51.1 40.3 59.6 44.9 54.7 37.8Z"
          strokeWidth="1.06"
        />
        <path d="M9.5 40.7Q31.4 23.2 61.9 36.3L55.1 37.9Q38.1 52.3 21.5 39.4Z" />
        <path
          d="M9.5 40.7Q19.6 31.4 36.9 31.1Q26.4 32.6 18.3 37.3Z"
          fill="var(--mark-ink, #302c27)"
          stroke="none"
        />
        <path d="M18.2 36.8 21.7 39.4M57.8 35.2 55 37.9" fill="none" strokeWidth="1.06" />
        <path
          d="M33 34.2Q38.1 27.5 44.5 33.1Z"
          fill="var(--mark-ink, #302c27)"
          strokeWidth="0.95"
        />
        <path
          d="M36.6 42C30.7 39.5 31.7 31.9 38.5 31.2C45.3 30.6 47.7 37.8 42.4 41.4L42 44 37.5 44.5Z"
          fill="var(--mark-bulb, #a8bfd0)"
        />
        <path
          d="M38.6 43.7 38 39.4C35.7 37.8 36.7 35.2 39.1 37.6C41 34.8 42.4 37.1 40.5 39.1L40.7 43.5"
          fill="none"
          strokeWidth="0.88"
        />
      </g>
    </svg>
  );
}

export function AgentGlyph({ id }: { id: AgentId }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="agent-glyph">
      {id === "brain" && (
        <>
          <BrainOutline />
          <BrainMesh />
          <path d="M26 34l12-6 15 7-13 9Z" />
          <circle cx="40" cy="35" r="3" fill="currentColor" />
        </>
      )}
      {id === "harness" && (
        <>
          <path d="m12 22 28-12 28 12v36L40 72 12 58Z" fill="var(--rust-fill)" />
          <path d="m12 22 28 14 28-14M40 36v36M26 18v34l27 13M54 16v36L26 65" />
        </>
      )}
      {id === "vision" && (
        <>
          <path d="M5 40 32 16 72 40 45 63Z" fill="var(--blue-fill)" />
          <path d="M5 40s30-36 67 0c-37 35-67 0-67 0Z" />
          <path d="m32 16 13 47" />
          <circle cx="39" cy="40" r="12" />
          <circle cx="39" cy="40" r="4" fill="currentColor" />
        </>
      )}
      {id === "navigation" && (
        <>
          <path d="m8 65 18-51 46 8-25 45Z" fill="var(--olive-fill)" />
          <path d="m8 65 64-43M26 14l21 53M23 55l14-25 15 12Z" />
          <circle cx="38" cy="40" r="4" fill="currentColor" />
        </>
      )}
      {id === "action" && (
        <>
          <path d="m12 67 4-15 17-8 4-31 18-3 10 26-14 12-4 20Z" fill="var(--rust-fill)" />
          <path d="m12 67 35 1M16 52l31 16M33 44l18 4M37 13l14 35M55 10l-4 38M65 36l7 12-9 9" />
          <circle cx="39" cy="47" r="6" />
        </>
      )}
      {id === "memory" && (
        <>
          <path d="m10 25 31-16 29 15-29 17Z" fill="var(--blue-fill)" />
          <path d="m10 40 31 17 29-17M10 54l31 17 29-17M10 25l31 16 29-17M41 9v62" />
          <path d="m10 25 31-16 29 15" />
        </>
      )}
    </svg>
  );
}
