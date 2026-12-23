"use client";

import { useState } from "react";
import Image from "next/image";
import { useIsDecember } from "@/app/hooks/useIsDecember";

interface DecemberImageProps {
  src: string;
  width: number;
  height: number;
  className?: string;
}

// Decorative header image shown only in December. Hidden from screen readers
// and from clicks, and removed if the file fails to load.
export default function DecemberImage({ src, width, height, className = "" }: DecemberImageProps) {
  const isDecember = useIsDecember();
  const [failed, setFailed] = useState(false);
  if (!isDecember || failed) return null;

  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      priority
      onError={() => setFailed(true)}
      className={`pointer-events-none select-none w-auto ${className}`}
    />
  );
}
