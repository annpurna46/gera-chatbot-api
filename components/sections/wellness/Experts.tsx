"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { wellness } from "@/lib/content/wellness";

/** Figma WellnessCentric: "Wellness Experts" blue panel + portrait, with 1 - 04 pager. */
export function Experts() {
  const e = wellness.experts;
  const [i, setI] = useState(0);
  const p = e.people[i];
  const n = e.people.length;
  return (
    <section aria-labelledby="experts-h" className="pt-16 lg:pt-24">
      <Container className="flex flex-col gap-4 pb-12">
        <p className="t-xxl text-accent">{e.eyebrow}</p>
        <h2 id="experts-h" className="t-h3 text-text">{e.title}</h2>
      </Container>
      <div className="grid lg:grid-cols-2" style={{ minHeight: 0 }}>
        <div className="flex flex-col justify-between gap-10 px-6 py-12 text-white lg:px-[84px] lg:py-16" style={{ background: "var(--color-rail)" }}>
          <div className="flex max-w-[474px] flex-col gap-3">
            <p className="t-xxl">{p.lead}</p>
            <p className="t-h4">{p.name}</p>
            <p className="t-r mt-3">{p.body}</p>
            <div className="mt-6 flex items-center gap-4">
              <button type="button" aria-label="Previous expert" disabled={i === 0} onClick={() => setI(i - 1)} className="disabled:opacity-30">‹</button>
              <button type="button" aria-label="Next expert" disabled={i === n - 1} onClick={() => setI(i + 1)} className="disabled:opacity-30">›</button>
              <span className="t-l" aria-live="polite">{i + 1} - {String(Math.max(n, 4)).padStart(2, "0")}</span>
            </div>
          </div>
          <ul className="flex items-end gap-4">
            {p.thumbs.map((t, k) => (
              <li key={t} className="relative overflow-hidden" style={{ width: [136, 117, 98][k], aspectRatio: "1.31" }}>
                <Image src={t} alt="" fill sizes="140px" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[750/831] bg-ice">
          <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
        </div>
      </div>
    </section>
  );
}
