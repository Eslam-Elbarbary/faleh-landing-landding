import Image from "next/image";

/**
 * The "فالح" wordmark exactly as it is drawn inside the official logo.
 *
 * `/assets/logo-wordmark*.png` are lifted from `/assets/logo.png` (the glyph
 * shapes only, on transparency) so every display-size occurrence of the name on
 * the site matches the logo instead of being re-set in a generic Arabic face.
 * The original logo file itself is untouched.
 */
export function BrandWordmark({
  tone = "dark",
  className = "",
  preload = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={tone === "light" ? "/assets/logo-wordmark-light.png" : "/assets/logo-wordmark.png"}
      alt="فالح"
      width={714}
      height={432}
      preload={preload}
      sizes="(max-width: 1023px) 220px, 340px"
      className={`h-auto w-full select-none ${className}`}
    />
  );
}
