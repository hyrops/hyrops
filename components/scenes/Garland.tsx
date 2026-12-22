import React from "react";

const strands = [9, 6, 4, 3, 2, 2, 3, 4, 6, 9];

export default function Garland() {
  return (
    <div className="absolute inset-x-0 top-0 flex justify-between px-[0.6em]">
      {strands.map((flowers, strand) => (
        <span
          key={strand}
          className="scene-loop animate-sway flex flex-col items-center"
          style={{ animationDelay: `${strand * -0.45}s` }}
        >
          {Array.from({ length: flowers }, (_, flower) => (
            <span
              key={flower}
              className={`-mt-[0.35em] size-[1.9em] rounded-full border-[0.35em] border-dotted ${
                (flower + strand) % 3 === 0
                  ? "border-marigold bg-white"
                  : "border-white bg-marigold"
              }`}
            />
          ))}
          <span className="-mt-[0.2em] h-[1.8em] w-[1em] rounded-b-full rounded-t-[0.2em] bg-whatsapp" />
        </span>
      ))}
    </div>
  );
}
