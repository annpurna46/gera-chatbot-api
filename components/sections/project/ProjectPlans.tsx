"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrowed } from "@/components/ui/SplitHeading";
import type { ProjectDetail } from "@/lib/content/projects";

type Props = ProjectDetail["plans"] & { slug: string };

/**
 * Figma: Project Plans (2716:10381). Blue 866px bar with Master / Floor / Unit plan tabs
 * and a unit picker, the plan image, then "Download Plans" and the completion documents link.
 * Tabs without an image yet are shown but not selectable.
 */
export function ProjectPlans({ slug, eyebrow, title, tabs, units, documentsUrl }: Props) {
  // Figma opens on Unit Plan: start on the last tab that has an image.
  const [tab, setTab] = useState(() => Math.max(0, tabs.map((t) => Boolean(t.image)).lastIndexOf(true)));
  const [unit, setUnit] = useState(units[0]);
  const plan = tabs[tab];

  return (
    <section aria-labelledby="plans-title" className="py-16 lg:py-32">
      <Container className="flex flex-col items-center gap-9">
        <div className="flex w-full flex-col items-center gap-14">
          <Eyebrowed id="plans-title" eyebrow={eyebrow} title={title} />
          <div className="flex w-full max-w-[866px] flex-col items-center justify-center gap-6 bg-brand px-6 py-8 md:h-[130px] md:flex-row md:gap-12 md:py-0">
            <div role="tablist" aria-label="Plan type" className="flex">
              {tabs.map((t, i) => {
                const on = i === tab;
                return (
                  <button
                    key={t.label}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-disabled={!t.image}
                    onClick={() => t.image && setTab(i)}
                    className={`w-[100px] py-3 font-sans text-[16px] leading-[26px] whitespace-nowrap text-white sm:w-[140px] sm:px-6 sm:text-[18px] ${on ? "border-b-[1.5px] border-white font-medium" : "border-b-[0.5px] border-white/72 font-light opacity-72"} ${t.image && !on ? "hover:opacity-100" : ""} ${t.image ? "" : "cursor-default"}`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <label className="relative block w-[240px]">
              <span className="sr-only">Unit type</span>
              <select value={unit} onChange={(e) => setUnit(e.target.value)} className="h-[50px] w-full cursor-pointer appearance-none rounded-[2px] border border-white bg-transparent px-6 font-sans text-[18px] leading-[26px] font-light text-white focus:outline-none">
                {units.map((u) => (
                  <option key={u} value={u} className="text-ink">{u}</option>
                ))}
              </select>
              <Image src="/images/icons/chevron-down-white.svg" alt="" width={24} height={24} className="pointer-events-none absolute top-1/2 right-[11px] -translate-y-1/2" />
            </label>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-12">
          {plan.image ? (
            <div role="tabpanel" aria-label={`${plan.label}, ${unit}`} className="relative aspect-[697/635] w-full max-w-[697px]">
              <Image src={plan.image} alt={`${plan.label} — ${unit}`} fill sizes="(min-width: 768px) 697px, 100vw" className="object-contain" />
            </div>
          ) : null}
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            <ButtonLink href={`/contact-us?project=${slug}&intent=plans`} className="w-[227px]">
              Download Plans
            </ButtonLink>
            <Link href={documentsUrl || `/contact-us?project=${slug}&intent=documents`} className="t-l text-ink underline decoration-1 underline-offset-4 transition-colors hover:text-accent">
              View Completion Documents
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
