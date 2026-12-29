"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { about } from "@/lib/content/about";

/** Figma About Us: "Five Decades. One Direction Forward." Year scrubber with one milestone shown at a time. */
export function Timeline() {
  const t = about.timeline;
  const [i, setI] = useState(0);
  const cur = t.items[i];
  const go = (n: number) => setI(Math.min(t.items.length - 1, Math.max(0, n)));
  return (
    <section aria-labelledby="timeline-h" className="bg-ice py-16 lg:py-24">
      <Container className="flex flex-col gap-12">
        <div className="flex items-start justify-between gap-6">
          <div className="flex flex-col gap-4">
            <p className="t-xxl text-accent">{t.eyebrow}</p>
            <h2 id="timeline-h" className="t-h3 text-text">{t.title[0]} <br className="hidden lg:block" />{t.title[1]}</h2>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous year" className="size-6 text-text transition-opacity disabled:opacity-20">‹</button>
            <button type="button" onClick={() => go(i + 1)} disabled={i === t.items.length - 1} aria-label="Next year" className="size-6 text-text transition-opacity disabled:opacity-20">›</button>
            <p aria-live="polite" className="t-l text-text">{i + 1} - {String(t.items.length).padStart(2, "0")}</p>
          </div>
        </div>
        <div className="grid items-center gap-8 lg:grid-cols-[504px_1fr] lg:gap-16" key={cur.year}>
          <div className="relative aspect-[504/350] overflow-hidden">
            <Image src={cur.image} alt="" fill sizes="(min-width: 1024px) 504px, 100vw" className="object-cover" />
          </div>
          <div className="flex max-w-[384px] flex-col gap-4">
            <h3 className="t-xxl text-text">{cur.title}</h3>
            <p className="t-r text-body">{cur.body}</p>
            <p className="t-h2 mt-6 text-accent">{cur.year}</p>
          </div>
        </div>
        <ol className="relative flex justify-between border-t border-accent/40 pt-6" aria-label="Milestones">
          {t.items.map((m, n) => (
            <li key={m.year}>
              <button type="button" onClick={() => setI(n)} aria-current={n === i ? "true" : undefined} className="relative flex flex-col items-center gap-3">
                <span aria-hidden className={`absolute -top-[31px] size-3 rounded-full border border-accent ${n <= i ? "bg-accent" : "bg-ice"}`} />
                <span className={`t-r ${n === i ? "text-text" : "text-text/70"}`}>{m.year}</span>
              </button>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
