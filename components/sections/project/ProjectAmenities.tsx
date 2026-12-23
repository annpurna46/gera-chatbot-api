"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { Container } from "@/components/layout/Container";
import { CarouselNav } from "@/components/ui/CarouselNav";
import type { ProjectDetail } from "@/lib/content/projects";

/**
 * Figma: Amenities (2716:9984). Ice band: a 497×654 photo carousel whose previous slide
 * peeks in from the rail edge, the copy and prev/next counter on the right, then the
 * amenity lists with icons.
 */
export function ProjectAmenities({ title, body, images, groups }: ProjectDetail["amenities"]) {
  const [index, setIndex] = useState(0);
  const n = images.length;

  /** Position of slide i relative to the active one, wrapped so the previous slide sits on the left. */
  const offset = (i: number) => {
    let k = (((i - index) % n) + n) % n;
    if (k > n / 2) k -= n;
    return k;
  };

  return (
    <section aria-labelledby="amenities-title" className="bg-ice py-16 lg:h-[1170px] lg:pt-16 lg:pb-0">
      <div className="flex flex-col gap-10 lg:relative lg:h-[654px]">
        <div className="relative mx-4 aspect-[497/654] overflow-hidden sm:mx-8 lg:absolute lg:inset-y-0 lg:left-0 lg:mx-0 lg:aspect-auto lg:w-[754px]">
          {images.map((src, i) => {
            const k = offset(i);
            return (
              <div
                key={src}
                aria-hidden={k !== 0}
                style={{ "--k": k } as CSSProperties}
                className={`absolute inset-y-0 left-0 w-full translate-x-[calc(var(--k)*(100%+16px))] lg:left-[257px] lg:w-[497px] lg:translate-x-[calc(var(--k)*533px)] ${Math.abs(k) > 1 ? "opacity-0 transition-none" : "transition-transform duration-700 ease-out"}`}
              >
                <Image src={src} alt="" fill sizes="(min-width: 1024px) 497px, 100vw" className="object-cover" />
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-10 px-4 sm:px-8 lg:absolute lg:inset-y-0 lg:left-[818px] lg:w-[476px] lg:justify-between lg:px-0">
          <div className="flex flex-col gap-8 lg:gap-12">
            <h2 id="amenities-title" className="t-h3 text-text">{title}</h2>
            <p className="t-l text-body">{body}</p>
          </div>
          {n > 1 ? (
            <CarouselNav
              onPrev={() => setIndex((i) => (i - 1 + n) % n)}
              onNext={() => setIndex((i) => (i + 1) % n)}
              canPrev
              canNext
              label={`${index + 1} - ${String(n).padStart(2, "0")}`}
            />
          ) : null}
        </div>
      </div>

      <Container className="mt-14 flex flex-col gap-10 lg:mt-[100px] lg:gap-[60px]">
        {groups.map((g) => (
          <div key={g.title} className="flex flex-col gap-6">
            <h3 className="t-xxl text-body">{g.title}</h3>
            <ul className="grid grid-cols-1 gap-x-[72px] gap-y-6 sm:grid-cols-2 lg:grid-cols-[repeat(4,252px)] lg:gap-y-8">
              {g.items.map((it) => (
                <li key={it.label} className="t-xl flex items-center gap-6 text-black">
                  <Image src={`/images/icons/v2/${it.icon}.svg`} alt="" width={24} height={24} className="shrink-0" />
                  <span>
                    {it.label}
                    {it.sup ? <sup className="text-[0.645em]">{it.sup}</sup> : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </section>
  );
}
