import type { AgentId } from "@/content/architecture";

export function BrainOutline() {
  return <path d="M18 59 12 29 38 9 66 22 61 57 40 72Z" fill="var(--ochre-fill)" />;
}

export function BrainMesh() {
  return <path d="m38 9 2 63M12 29l49 28M18 59l48-37" />;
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
