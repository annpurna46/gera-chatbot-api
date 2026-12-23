import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  size?: "md" | "lg";
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
  children?: ReactNode;
};

/** Orange eyebrow + Canela heading used at the top of every section. */
export function SectionHeading({ eyebrow, title, size = "md", align = "left", tone = "dark", as: Tag = "h2", className = "", children }: Props) {
  return (
    <div className={`flex flex-col gap-6 md:gap-8 ${align === "center" ? "items-center text-center" : "items-start"} ${className}`}>
      {eyebrow ? <p className="type-eyebrow">{eyebrow}</p> : null}
      <Tag className={`${size === "lg" ? "type-h2-lg" : "type-h2"} ${tone === "light" ? "text-white" : "text-text"}`}>{title}</Tag>
      {children}
    </div>
  );
}
