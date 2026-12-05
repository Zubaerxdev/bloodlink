export default function SectionHeading({
  eyebrow,
  title,
  description,
  as: HeadingTag = "h2",
  align = "left",
  className = "",
}) {
  const alignment = align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl";

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C62828] mb-2">
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#202124] leading-snug">
        {title}
      </HeadingTag>
      {description ? (
        <p className="mt-2.5 text-base text-[#52525B] leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
