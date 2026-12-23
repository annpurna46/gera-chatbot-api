import type { ReactNode } from "react";

type Props = { eyebrow?: string; title: ReactNode; intro?: string; id?: string; as?: "h1" | "h2" };

/**
 * 04/11/26 mockups: orange eyebrow, 96px Futura Light title (max 938px) and a 763px
 * intro paragraph pushed to the right edge. Used by "Spaces Designed For Life Well Lived",
 * "ChildCentric Academies" and "Explore More Exceptional Properties".
 */
export function SplitHeading({ eyebrow, title, intro, id, as: Tag = "h2" }: Props) {
  return (
    <div className="flex flex-col gap-6">
      {eyebrow ? <p className="t-xxl text-accent">{eyebrow}</p> : null}
      <div className="flex flex-col gap-6 lg:gap-11">
        <Tag id={id} className="t-h1 max-w-[938px] text-text">{title}</Tag>
        {intro ? <p className="t-xl max-w-[763px] self-end text-body">{intro}</p> : null}
      </div>
    </div>
  );
}

/** Orange eyebrow over a Futura Light title; centred or left-aligned. */
export function Eyebrowed({
  eyebrow,
  title,
  size = "h2",
  align = "center",
  tone = "dark",
  id,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  size?: "h1" | "h2" | "h3";
  align?: "center" | "left";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
}) {
  const cls = size === "h1" ? "t-h1" : size === "h3" ? "t-h3" : "t-h2";
  return (
    <div className={`flex flex-col gap-6 ${align === "center" ? "items-center text-center" : "items-start"} ${className}`}>
      {eyebrow ? <p className="t-xxl text-accent">{eyebrow}</p> : null}
      <h2 id={id} className={`${cls} ${tone === "light" ? "text-white" : "text-text"}`}>{title}</h2>
    </div>
  );
}
