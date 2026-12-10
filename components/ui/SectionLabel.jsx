// The small chapter label above each section heading:
//   CHAPTER I ——— THE FOUNDER
//
//   <SectionLabel chapter="I">The Founder</SectionLabel>                 (dark sections)
//   <SectionLabel chapter="I" tone="light">The Founder</SectionLabel>    (ivory sections)

export default function SectionLabel({ chapter, children, tone = "dark", className = "" }) {
  const color = tone === "light" ? "text-gold-deep" : "text-gold";

  return (
    <div className={`label flex items-center gap-4 ${color} ${className}`}>
      {chapter && <span>Chapter {chapter}</span>}
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
      <span>{children}</span>
    </div>
  );
}
