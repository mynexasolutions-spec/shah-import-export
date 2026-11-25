type Props = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  dark?: boolean;
  className?: string;
};

/** Heading with the orange highlighted word pattern used across the design. */
export default function SectionHeading({ eyebrow, title, highlight, subtitle, dark, className = "" }: Props) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h2
        className={`text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title} {highlight && <span className="text-brand-500">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className={`mt-3 max-w-2xl text-base sm:text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
