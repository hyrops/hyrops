"use client";

import { useState } from "react";
import { Monitor } from "lucide-react";

interface MediaFrameProps {
  src?: string;
  alt: string;
  title?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export default function MediaFrame({
  src,
  alt,
  title,
  aspectClass = "aspect-[4/3]",
  className = "",
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex ${aspectClass} w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#10233F] to-[#1D3B66] p-6 text-center text-white ${className}`}
      >
        <Monitor className="size-8 text-[#10B981] mb-2" aria-hidden="true" />
        <p className="text-sm font-semibold">{title || alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative ${aspectClass} w-full overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
}
