import { type ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  children?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  children,
}: Props) {
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`mb-12 max-w-2xl ${alignClass}`}>
      {eyebrow ? (
        <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-neutral-500">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-serif text-2xl font-semibold tracking-tight text-navy md:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 font-sans text-base leading-relaxed text-neutral-600">
          {subtitle}
        </p>
      ) : null}
      {children}
    </div>
  );
}
