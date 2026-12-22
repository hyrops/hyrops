import React from "react";

export type ParticleKind = "petals" | "confetti" | "balloons";

const colors = ["bg-white", "bg-marigold", "bg-ice", "bg-brand", "bg-coral"];

export default function FestiveParticles({ kind }: { kind: ParticleKind }) {
  const count = kind === "balloons" ? 9 : 18;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const left = (i * 37 + 5) % 96;
        const delay = -((i * 1.7) % 9);
        const color = colors[i % colors.length];

        if (kind === "balloons") {
          return (
            <span
              key={`${kind}-${i}`}
              className="scene-loop animate-rise absolute bottom-0 flex flex-col items-center"
              style={
                {
                  left: `${left}%`,
                  animationDelay: `${delay}s`,
                  "--drift": `${(i % 3) - 1}em`,
                } as React.CSSProperties
              }
            >
              <span className={`h-[4em] w-[3.3em] rounded-[50%] ${color}`} />
              <span className="h-[4em] w-px bg-navy/50" />
            </span>
          );
        }

        return (
          <span
            key={`${kind}-${i}`}
            className={`scene-loop animate-fall absolute top-0 ${color} ${
              kind === "petals"
                ? "h-[1.3em] w-[0.9em] rounded-[80%_10%_80%_10%]"
                : "h-[1.2em] w-[0.5em]"
            }`}
            style={
              {
                left: `${left}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${6 + (i % 4)}s`,
                "--drift": `${((i % 5) - 2) * 2}em`,
                "--spin": `${i % 2 ? 540 : -420}deg`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
