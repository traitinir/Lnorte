import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <header className={`section-heading section-heading--${align} ${className}`.trim()}>
      <div className="section-heading__eyebrow">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__line" aria-hidden="true" />
        <span className="section-heading__label">{eyebrow}</span>
      </div>
      <h2 className="section-heading__title">{title}</h2>
      {subtitle ? <p className="section-heading__subtitle">{subtitle}</p> : null}
    </header>
  );
}
