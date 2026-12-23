"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import type { ProjectDetail } from "@/lib/content/projects";

/**
 * Figma: Project Progress (2719:10691). Brand-blue band: month tabs, tower picker and a
 * 600px construction-update still with play button, caption and duration.
 */
export function ProjectProgress({ title, months, towers, poster, caption, duration, videoUrl }: ProjectDetail["progress"]) {
  const [month, setMonth] = useState(0);
  const [tower, setTower] = useState(towers[0]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <section aria-labelledby="progress-title" className="bg-brand py-16 text-white">
      <Container className="flex flex-col gap-10 lg:gap-14">
        <div className="flex flex-col gap-8">
          <h2 id="progress-title" className="t-h2">
            {title[0]}
            <br />
            {title[1]}
          </h2>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div role="tablist" aria-label="Month" className="no-scrollbar flex overflow-x-auto border-b border-white/30 md:w-[680px]">
              {months.map((m, i) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={i === month}
                  onClick={() => setMonth(i)}
                  className={`t-l -mb-px h-[49px] w-[150px] shrink-0 border-b-2 pb-[11px] text-center transition-colors sm:w-[170px] ${i === month ? "border-white text-white" : "border-transparent text-white/70 hover:text-white"}`}
                >
                  {m}
                </button>
              ))}
            </div>
            <label className="relative block w-[238px] shrink-0">
              <span className="sr-only">Tower</span>
              <select value={tower} onChange={(e) => setTower(e.target.value)} className="t-l h-[50px] w-full cursor-pointer appearance-none border border-white bg-transparent px-[15px] text-white focus:outline-none">
                {towers.map((t) => (
                  <option key={t} value={t} className="text-ink">{t}</option>
                ))}
              </select>
              <Image src="/images/icons/v2/chevron-down-thin-white.svg" alt="" width={12} height={6} className="pointer-events-none absolute top-1/2 right-[19px] -translate-y-1/2" />
            </label>
          </div>
        </div>

        <div className="relative aspect-[1228/600] min-h-[320px] overflow-hidden rounded-[8px] lg:aspect-auto lg:h-[600px]">
          <Image src={poster} alt="" fill sizes="(min-width: 1356px) 1228px, 100vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-black/35" />
          <button type="button" onClick={() => dialogRef.current?.showModal()} aria-label={`Play ${tower} update, ${months[month]}`} className="absolute top-1/2 left-1/2 size-[72px] -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-105 lg:size-[104px]">
            <Image src="/images/icons/v2/play-circle.svg" alt="" fill />
          </button>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[160px] bg-gradient-to-b from-transparent to-black/60" />
          <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-4 lg:right-10 lg:bottom-8 lg:left-10">
            <div className="flex flex-col gap-1">
              <p className="t-xxl whitespace-pre">{`${tower}  ·  ${months[month]}`}</p>
              <p className="t-r text-white/80">{caption}</p>
            </div>
            <span className="t-r flex h-9 w-[84px] shrink-0 items-center justify-center border border-white/50 bg-black/40">{duration}</span>
          </div>
        </div>
      </Container>

      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto w-[min(960px,92vw)] bg-black p-0 text-white backdrop:bg-black/80"
      >
        <button type="button" onClick={() => dialogRef.current?.close()} className="absolute top-2 right-3 z-10 text-[28px] leading-none" aria-label="Close">
          ×
        </button>
        {videoUrl ? (
          <iframe src={videoUrl} title="Construction update" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="block aspect-video w-full" />
        ) : (
          <p className="p-10 text-center text-[18px]">The {months[month]} update for {tower} is coming soon.</p>
        )}
      </dialog>
    </section>
  );
}
