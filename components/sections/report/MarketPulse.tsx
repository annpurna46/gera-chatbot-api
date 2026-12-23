"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { RealtyReportPage, ZoneRanking } from "@/types/realty-report";

function LockBadge() {
  return (
    <span className="absolute top-1/2 right-6 flex -translate-y-1/2 items-center gap-1 rounded-[30px] bg-ink px-2 py-[5px] text-[14px] leading-5 font-semibold text-white">
      <Image src="/images/icons/lock.svg" alt="" width={12} height={12} />
      Locked
    </span>
  );
}

function RankingRow({ row, unit }: { row: ZoneRanking; unit: string }) {
  // Figma: bar fill = value as a percentage of the track (5% -> 14px of 280px).
  const bar = Math.min(100, Math.max(2, row.value));
  return (
    <li className="relative border-b border-white">
      <div className={`flex items-center justify-between gap-4 px-6 py-[26px] ${row.locked ? "blur-[5px] select-none" : ""}`} aria-hidden={row.locked}>
        <span className="w-[26px] text-right font-sans text-[22px] font-bold text-ink">{row.rank}</span>
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-[16px] leading-6 font-semibold text-text">{row.zone}</span>
          <span className="relative block h-1 w-full rounded-[2px] bg-line">
            <span className="absolute inset-y-0 left-0 rounded-[2px] bg-accent-bar" style={{ width: `${bar}%` }} />
          </span>
        </div>
        <span className="text-[16px] leading-7 font-bold whitespace-nowrap text-accent-bar">
          +{row.value}
          {unit}
        </span>
      </div>
      {row.locked ? (
        <>
          <span className="sr-only">Rank {row.rank} is locked. Unlock the full report to view.</span>
          <LockBadge />
        </>
      ) : null}
    </li>
  );
}

/** Figma: Pune Market Pulse (1910:4024). */
export function MarketPulse({ pulse }: { pulse: RealtyReportPage["pulse"] }) {
  const [metricId, setMetricId] = useState(pulse.metrics[0]?.id ?? "");
  const [year, setYear] = useState(pulse.years[0]);
  const metric = pulse.metrics.find((m) => m.id === metricId) ?? pulse.metrics[0];
  const lockedPreview: ZoneRanking[] = [10, 9, 8, 7, 6].map((rank) => ({ rank, zone: "Locked micro-market", value: 0, locked: true }));
  const rows = metric && metric.rankings.length ? metric.rankings : lockedPreview;

  return (
    <section id="market-pulse" data-anchor className="bg-white py-16 lg:py-20">
      <Container className="flex flex-col gap-14">
        <SectionHeading eyebrow="Pune Market Pulse" title={pulse.title}>
          <div className="flex w-full flex-col justify-between gap-6 md:flex-row md:items-center">
            <p className="text-[16px] leading-[26px] text-text md:text-[18px]">
              {pulse.intro[0]}
              <br />
              {pulse.intro[1]}
            </p>
            <label className="relative flex w-[230px] shrink-0 items-center bg-ink">
              <span className="sr-only">Report year</span>
              <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="w-full cursor-pointer appearance-none bg-transparent px-6 py-3 text-[18px] leading-[26px] font-light text-white focus:outline-none"
              >
                {pulse.years.map((y) => (
                  <option key={y} value={y} className="text-ink">
                    Year {y}
                  </option>
                ))}
              </select>
              <Image src="/images/icons/chevron-down-white.svg" alt="" width={24} height={24} className="pointer-events-none absolute right-6" />
            </label>
          </div>
        </SectionHeading>

        <div className="flex flex-col gap-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line px-0 py-6 sm:grid-cols-3 md:px-12 xl:grid-cols-5 xl:gap-14">
            {pulse.stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <dt className="font-[family-name:var(--font-futura)] text-[14px] leading-5 font-medium tracking-[0.02em] text-text-body">{s.label}</dt>
                <dd className="font-[family-name:var(--font-futura)] text-[36px] leading-[1.1] font-light tracking-[0.02em] whitespace-nowrap text-text capitalize xl:text-[44px]">{s.value}</dd>
                <dd className="type-body-l text-accent">{s.change}</dd>
              </div>
            ))}
          </dl>

          <div role="tablist" aria-label="Map metric" className="flex flex-wrap gap-2">
            {pulse.metrics.map((m) => {
              const selected = m.id === metric?.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMetricId(m.id)}
                  className={`type-body-r rounded-[50px] border border-ink px-6 py-3 transition-colors ${selected ? "bg-ink text-white" : "text-ink hover:bg-ink/5"}`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-6 xl:flex-row">
            <div className="relative aspect-[770/600] w-full overflow-hidden rounded-[8px] border border-line xl:w-[770px] xl:shrink-0">
              {/* Figma crops the exported map screenshot to this frame. */}
              <Image src={pulse.map.src} alt={pulse.map.alt} width={1920} height={1702} sizes="(min-width: 1280px) 770px, 100vw" className="absolute top-[-36.82%] left-[-5.36%] h-[158.83%] w-[139.59%] max-w-none" />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6">
              <div className="overflow-hidden rounded-[8px] bg-ice">
                <div className="flex flex-col gap-1 rounded-t-[8px] bg-ink p-6 text-white">
                  <p className="text-[18px] leading-[26px] font-semibold">Zone Rankings — {metric?.label}</p>
                  <p className="text-[11px]">Gera PRRR {year} Data</p>
                </div>
                <ol>
                  {rows.map((r) => (
                    <RankingRow key={`${metric?.id}-${r.rank}`} row={r} unit={metric?.unit ?? ""} />
                  ))}
                </ol>
              </div>
              <ButtonLink href="#get-report" className="w-full" icon={<Image src="/images/icons/lock-open.svg" alt="" width={24} height={24} className="transition group-hover:invert" />}>
                Unlock the Full Report
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
