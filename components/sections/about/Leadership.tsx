"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { CarouselNav } from "@/components/ui/CarouselNav";
import { useCarousel } from "@/lib/hooks/useCarousel";
import { about } from "@/lib/content/about";

/** Figma About Us: "The People Behind Every Promise." Portrait carousel; the bio slides up on hover or focus. */
export function Leadership() {
  const l = about.leadership;
  const [tab, setTab] = useState(0);
  const c = useCarousel<HTMLUListElement>();
  return (
    <section aria-labelledby="leaders-h" className="py-16 lg:py-24">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row">
          <div className="flex flex-col gap-4">
            <p className="t-xxl text-accent">{l.eyebrow}</p>
            <h2 id="leaders-h" className="t-h3 text-text">{l.title[0]} <br className="hidden lg:block" />{l.title[1]}</h2>
          </div>
          <div className="flex max-w-[663px] flex-col gap-8">
            <p className="t-r text-body">{l.intro}</p>
            <div role="tablist" aria-label="Team" className="no-scrollbar flex gap-8 overflow-x-auto">
              {l.tabs.map((t, i) => (
                <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`t-xl whitespace-nowrap border-b pb-2 ${tab === i ? "border-accent text-text" : "border-transparent text-body"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
        <ul ref={c.trackRef} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto">
          {l.people.map((p) => (
            <li key={p.name} className="group w-[78%] shrink-0 snap-start sm:w-[40%] lg:w-[288px]">
              <div className="relative aspect-[3/4] overflow-hidden bg-ice">
                <Image src={p.image} alt={`${p.name}, ${p.role}`} fill sizes="288px" className="object-cover object-top" />
                <div className="absolute inset-0 flex translate-y-full items-end bg-ink/80 p-5 transition-transform duration-500 group-focus-within:translate-y-0 group-hover:translate-y-0">
                  <ul className="t-s flex flex-col gap-2 text-white">{p.bio.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
              </div>
              <button type="button" className="mt-4 block text-left focus-visible:outline-2" aria-label={`Show bio: ${p.name}`}>
                <span className="t-s block text-accent">{p.role}</span>
                <span className="t-h5 block text-text">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <CarouselNav onPrev={c.prev} onNext={c.next} canPrev={c.canPrev} canNext={c.canNext} label={`${c.index} - ${String(c.count).padStart(2, "0")}`} className="self-end" />
      </Container>
    </section>
  );
}
