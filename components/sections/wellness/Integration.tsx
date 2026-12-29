"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { wellness } from "@/lib/content/wellness";

/** Figma WellnessCentric: "Wellness Integration", Design / Amenities tabs over a full-bleed photo. */
export function Integration() {
  const w = wellness.integration;
  const [tab, setTab] = useState(1);
  return (
    <section aria-labelledby="integration-h" className="pt-16 lg:pt-24">
      <Container className="flex flex-col gap-4 pb-12">
        <p className="t-xxl text-accent">{w.eyebrow}</p>
        <h2 id="integration-h" className="t-h3 text-text">{w.title}</h2>
      </Container>
      <div className="relative flex min-h-[560px] flex-col justify-between overflow-hidden bg-ink text-white lg:h-[836px]">
        <Image src={w.image} alt="" fill sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-ink/40" />
        <div role="tablist" aria-label="Wellness integration" className="relative grid grid-cols-2 pt-10 text-center">
          {w.tabs.map((t, i) => (
            <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`t-h4s pb-5 transition-opacity ${tab === i ? "border-b border-white/70 opacity-100" : "opacity-70 hover:opacity-100"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="relative px-6 pb-12 lg:px-[168px] lg:pb-16">
          {tab === 1 ? (
            <ul className="t-xl mb-12 flex max-w-[760px] flex-wrap items-center gap-x-6 gap-y-3">
              {w.amenities.map((a) => (
                <li key={a} className="flex items-center gap-6 after:size-1.5 after:rounded-full after:bg-accent last:after:hidden">{a}</li>
              ))}
            </ul>
          ) : null}
          <p className="t-l ml-auto max-w-[600px]">{w.note}</p>
        </div>
      </div>
    </section>
  );
}
