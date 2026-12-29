"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Container } from "@/components/layout/Container";
import { about } from "@/lib/content/about";

/** Figma About Us: "Our Philosophy" split panel (Why / Mission / Vision) and "The Values We Build On". */
export function Philosophy() {
  const { philosophy: p, values: v } = about;
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <section aria-labelledby={`${id}-h`} className="py-16 lg:py-24">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col gap-4">
          <p className="t-xxl text-accent">{p.eyebrow}</p>
          <h2 id={`${id}-h`} className="t-h3 text-text">{p.title[0]} <br className="hidden lg:block" />{p.title[1]}</h2>
        </div>
      </Container>
      <div className="mt-12 grid lg:grid-cols-2">
        <div className="relative aspect-[700/520] lg:aspect-auto lg:min-h-[520px]">
          <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-between gap-10 bg-rail px-6 py-12 text-white lg:px-20 lg:py-16" style={{ background: "var(--color-rail)" }}>
          <div role="tablist" aria-label="Our philosophy" className="flex flex-col items-end gap-4">
            {p.tabs.map((t, i) => (
              <button
                key={t.label}
                role="tab"
                id={`${id}-t${i}`}
                aria-selected={active === i}
                aria-controls={`${id}-p`}
                onClick={() => setActive(i)}
                className={`t-h4 text-right transition-opacity ${active === i ? "opacity-100" : "opacity-60 hover:opacity-90"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${active}`} className="t-r max-w-[374px]">{p.tabs[active].body}</p>
        </div>
      </div>
      <Container className="mt-16 flex flex-col gap-12 lg:mt-24">
        <h2 className="t-h4 text-text">{v.title}</h2>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {v.items.map((it) => (
            <li key={it.title} className="flex flex-col gap-3">
              <svg aria-hidden width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mb-3">
                <path d="M6 16 16 6l10 10M10 20l6-6 6 6M13 24l3-3 3 3" />
              </svg>
              <h3 className="t-xl text-text">{it.title}</h3>
              <p className="t-r text-text">{it.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
