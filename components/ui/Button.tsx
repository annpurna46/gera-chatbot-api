import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Tone = "dark" | "light";

const base =
  "group relative inline-flex items-center justify-center gap-4 overflow-hidden rounded-[2px] border px-6 py-[14px] " +
  "font-[family-name:var(--font-futura)] text-[18px] leading-[26px] font-medium transition-colors duration-300 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const tones: Record<Tone, string> = {
  dark: "border-ink text-ink hover:text-white focus-visible:outline-ink",
  light: "border-white text-white hover:text-ink focus-visible:outline-white",
};

const fills: Record<Tone, string> = { dark: "bg-ink", light: "bg-white" };

/** The Figma button hides an 800px fill bar off-canvas; on hover it slides in. */
function Fill({ tone }: { tone: Tone }) {
  return (
    <span
      aria-hidden
      className={`absolute inset-0 -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0 group-disabled:translate-x-[-100%] ${fills[tone]}`}
    />
  );
}

type Common = { tone?: Tone; className?: string; children: ReactNode; icon?: ReactNode };

export function Button({ tone = "dark", className = "", children, icon, ...rest }: Common & ComponentPropsWithoutRef<"button">) {
  return (
    <button className={`${base} ${tones[tone]} ${className}`} {...rest}>
      <Fill tone={tone} />
      <span className="relative">{children}</span>
      {icon ? <span className="relative">{icon}</span> : null}
    </button>
  );
}

export function ButtonLink({ tone = "dark", className = "", children, icon, href, ...rest }: Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href">) {
  return (
    <Link href={href} className={`${base} ${tones[tone]} ${className}`} {...rest}>
      <Fill tone={tone} />
      <span className="relative">{children}</span>
      {icon ? <span className="relative">{icon}</span> : null}
    </Link>
  );
}

/** Underlined text link ("Explore the Data", "Read More"). */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 text-[18px] leading-[26px] text-ink underline decoration-1 underline-offset-[6px] transition-colors hover:text-accent ${className}`}
    >
      {children}
    </Link>
  );
}
