"use client";

import Image from "next/image";

interface LogoProps {
  variant?: "full" | "icon";
  className?: string;
  height?: number;
  priority?: boolean;
}

export default function Logo({ variant = "full", className, height = 36, priority = false }: LogoProps) {
  const src = variant === "full" ? "/logo-full-dark.png" : "/logo-icon-dark.png";

  const ratio = variant === "full" ? 497 / 306 : 424 / 253;
  const width = Math.round(height * ratio);

  return (
    <Image
      src={src}
      alt="LK – אנחנו בונים אתרים"
      width={width}
      height={height}
      className={className}
      style={{ height, width: "auto" }}
      priority={priority}
    />
  );
}
