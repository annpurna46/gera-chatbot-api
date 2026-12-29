"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { wellness } from "@/lib/content/wellness";

/** Figma WellnessCentric: "The GERA Advantage": benefit list, active row in full ink, others faded. */
export function AdvantageAccordion() {
  const a = wellness.advantage;
  const [i, setI] = useState(0);
  return (
    <section aria-labelledby="adv-h" className="py-16 lg:py-24">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <p className="t-xxl text-text">{a.eyebrow}</p>
          <h2 id="adv-h" className="t-h3 text-text">{a.title[0]} <br className="hidden lg:block" />{a.title[1]}</h2>
        </div>
        <div className="grid items-center gap-10 lg:grid-cols-[624px_1fr] lg:gap-[84px]">
          <div className="relative aspect-[624/478] overflow-hidden">
            <Image src={a.image} alt="" fill sizes="(min-width: 1024px) 624px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-10">
            <ul className="border-b border-text/15">
              {a.items.map((it, n) => (
                <li key={it} className="border-t border-text/15">
                  <button type="button" aria-pressed={i === n} onClick={() => setI(n)} className={`t-h4s w-full py-6 text-left transition-opacity ${i === n ? "text-text" : "text-text/40 hover:text-text/70"}`}>
                    {it}
                  </button>
                </li>
              ))}
            </ul>
            <ButtonLink href={a.cta.href} className="self-center">{a.cta.label}</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
