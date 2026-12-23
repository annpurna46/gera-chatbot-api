"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { HomeInsight } from "@/lib/content/home";

type Props = { eyebrow: string; title: string; tabs: string[]; years: string[]; items: HomeInsight[] };

/**
 * Figma: Container "Real Estate Intelligence" (2789:16292, Home V2) — heading, category tabs
 * with a year picker, then three 700px tiles split by 2px white rules.
 * Tabs filter by category; until the CMS supplies categorised posts, a tab with no
 * matching items keeps showing the featured tiles so the row never empties.
 */
export function IntelligenceInsights({ eyebrow, title, tabs, years, items }: Props) {
  const [tab, setTab] = useState(tabs[0]);
  const [year, setYear] = useState("");
  const filtered = items.filter((i) => (!i.category || i.category === tab) && (!year || !i.year || i.year === year));
  const shown = filtered.length ? filtered : items;

  return (
    <section aria-labelledby="intel-title" className="flex flex-col gap-10 pt-16 pb-16 lg:gap-14 lg:pt-32 lg:pb-32">
      <div className="flex flex-col gap-6 px-4 sm:px-8 lg:pl-[66px]">
        <p className="t-xxl text-accent">{eyebrow}</p>
        <h2 id="intel-title" className="t-h2 text-text">{title}</h2>
      </div>

      <div className="flex flex-col gap-6 px-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:pr-16 lg:pl-[66px]">
        <div role="tablist" aria-label="Insight type" className="no-scrollbar flex w-fit max-w-full gap-8 overflow-x-auto border-b border-line">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={t === tab}
              onClick={() => setTab(t)}
              className={`t-xl -mb-px flex h-[45px] shrink-0 items-center border-b px-3 py-2 whitespace-nowrap text-body transition-colors ${t === tab ? "border-[#1f98d6]" : "border-transparent hover:text-text"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="relative flex w-fit items-center gap-3">
          <span className="sr-only">Select year</span>
          <select value={year} onChange={(e) => setYear(e.target.value)} className="t-xl cursor-pointer appearance-none bg-transparent pr-9 text-body focus:outline-none">
            <option value="">Select Year</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <Image src="/images/icons/caret-black.svg" alt="" width={24} height={24} className="pointer-events-none absolute right-0 opacity-80" />
        </label>
      </div>

      <ul role="tabpanel" aria-label={tab} className="grid grid-cols-1 md:grid-cols-3">
        {shown.map((item) => (
          <li key={item.title} className="border-white md:border-r-2 md:first:border-l-2">
            <Link href={item.href} className="group relative block h-[480px] overflow-hidden md:h-[560px] lg:h-[700px]">
              <Image src={item.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: item.position ?? "50% 50%" }} />
              {item.mark ? (
                <span
                  aria-hidden
                  className="absolute top-[12%] left-1/2 block aspect-[263/237] w-[55%] -translate-x-1/2 bg-white/50 [mask-image:url(/images/home/insight-report-mark.png)] [mask-size:contain] [mask-repeat:no-repeat] [mask-position:center]"
                />
              ) : null}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-b from-transparent to-black to-75%" />
              <span className="absolute inset-x-0 bottom-0 flex flex-col gap-6 px-6 py-12">
                <span className="t-disp-body text-white">{item.title}</span>
                <span className="w-fit font-sans text-[18px] leading-[26px] text-white underline decoration-1 underline-offset-[6px] transition-colors group-hover:text-accent">Explore More</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
