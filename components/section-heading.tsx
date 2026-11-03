type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  id?: string;
  align?: "center" | "start";
  tone?: "light" | "dark";
};

export function SectionHeading({ title, subtitle, eyebrow, id, align = "center", tone = "light" }: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  const rule = <span aria-hidden className={`h-[2px] w-6 rounded-full ${dark ? "bg-gold" : "bg-green-600"}`} />;
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-xl text-center md:text-right"}>
      {eyebrow && (
        <p className={`inline-flex items-center gap-2 text-eyebrow ${dark ? "text-gold" : "text-green-700"}`}>
          {rule}
          {eyebrow}
          {centered && rule}
        </p>
      )}
      <h2 id={id} className={`mt-3 text-section ${dark ? "text-white" : "text-green-950"}`}>
        {title}
      </h2>
      {subtitle && <p className={`mt-4 text-lead ${dark ? "text-white/80" : "text-muted"}`}>{subtitle}</p>}
    </div>
  );
}
