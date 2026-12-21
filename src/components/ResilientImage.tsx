"use client";

import Image from "next/image";
import { useState } from "react";

export function ResilientImage({
  src,
  alt,
  sizes,
  priority,
  unoptimized,
  fallbackLabel,
  objectPosition,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority: boolean;
  unoptimized: boolean;
  fallbackLabel: string;
  objectPosition?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [useOriginal, setUseOriginal] = useState(false);

  if (failed) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#f3efe7] px-8 text-center"
        role="img"
        aria-label={`${alt} — image unavailable`}
      >
        <span className="absolute -top-[8%] -right-[6%] h-[32%] w-[38%] rotate-[-5deg] bg-[#ffd23f]/45" />
        <span className="absolute -bottom-[8%] -left-[8%] h-[34%] w-[48%] rotate-[4deg] bg-[#2497c9]/25" />
        <span className="relative z-10 font-display text-lg font-bold text-ink-soft">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={unoptimized || useOriginal}
      className="object-cover"
      style={objectPosition ? { objectPosition } : undefined}
      onError={() => {
        if (!unoptimized && !useOriginal && src.startsWith("/")) {
          setUseOriginal(true);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
