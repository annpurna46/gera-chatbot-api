"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import type { Faq } from "@/lib/content/home";

/** Figma: FAQ (2789:16199 Home V2, 2746:13166 Project Detail). First question open by default; FAQPage schema for search/AI answers. */
export function FaqAccordion({ title, items }: { title: string; items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((f) => !f.answer.startsWith("COPY PENDING"))
      .map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <section aria-labelledby="faq-title" className="pt-16 pb-16 lg:pt-32 lg:pb-[100px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col items-end gap-16">
          <h2 id="faq-title" className="t-h2 w-full max-w-[759px] self-start text-text">{title}</h2>
          <ul className="w-full max-w-[1000px] border-b-[0.5px] border-text/50 lg:mr-[30px]">
            {items.map((f, i) => {
              const isOpen = open === i;
              const panelId = `${base}-panel-${i}`;
              return (
                <li key={f.question} className="border-t-[0.5px] border-text/50">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="t-xxl flex w-full items-center justify-between gap-6 p-6 text-left text-text transition-colors hover:text-ink"
                    >
                      {f.question}
                      <Image src={isOpen ? "/images/icons/minus.svg" : "/images/icons/plus.svg"} alt="" width={24} height={24} className="shrink-0" />
                    </button>
                  </h3>
                  <div id={panelId} role="region" hidden={!isOpen} className="t-l px-6 pb-6 text-text/80">
                    {f.answer}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <ButtonLink href="/faqs" className="w-[227px] lg:ml-[198px]">
          View all FAQs
        </ButtonLink>
      </Container>
    </section>
  );
}
