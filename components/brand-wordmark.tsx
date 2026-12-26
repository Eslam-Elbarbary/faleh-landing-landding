import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * The "فالح" wordmark using the official logo-wordmark.png asset.
 */
export function BrandWordmark({
  tone = "dark",
  className = "",
  style,
}: {
  tone?: "dark" | "light";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Image
      src="/assets/logo-wordmark.png"
      alt="فالح"
      width={600}
      height={440}
      priority
      style={style}
      className={`block h-auto w-full object-contain ${tone === "light" ? "brightness-0 invert" : ""} ${className}`}
    />
  );
}
