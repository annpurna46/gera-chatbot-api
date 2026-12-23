"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrowed } from "@/components/ui/SplitHeading";
import type { ProjectDetail } from "@/lib/content/projects";

/**
 * Figma: Connectivity (2716:10040). Category list on the left (the selected one gets an
 * ice tile behind its icon, as "Shopping & Retail" does in Figma) and the location map.
 */
export function ProjectConnectivity({ eyebrow, title, map, categories }: ProjectDetail["connectivity"]) {
  const [active, setActive] = useState(Math.min(2, categories.length - 1));

  return (
    <section aria-labelledby="connectivity-title" className="py-16 lg:py-32">
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-col gap-10 lg:w-[465px] lg:shrink-0 lg:gap-[72px]">
          <Eyebrowed id="connectivity-title" eyebrow={eyebrow} title={title} size="h3" align="left" />
          <ul className="flex flex-col gap-9">
            {categories.map((c, i) => {
              const on = i === active;
              return (
                <li key={c.label}>
                  <button type="button" aria-pressed={on} onClick={() => setActive(i)} className={`t-xl flex items-center text-black transition-colors hover:text-ink ${on ? "-my-[10px] gap-[14px]" : "gap-6"}`}>
                    <span className={`flex shrink-0 rounded-[4px] ${on ? "bg-ice p-[10px]" : ""}`}>
                      <Image src={`/images/icons/v2/${c.icon}.svg`} alt="" width={24} height={24} />
                    </span>
                    {c.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        {/* Figma crops the map to a 697×684 window, offset into the image. */}
        <div className="relative aspect-[697/684] w-full overflow-hidden rounded-[8px] lg:w-[697px] lg:shrink-0">
          <div className="absolute" style={{ left: "-65.31%", top: "-21.32%", width: "185.47%", height: "135.19%" }}>
            <Image src={map} alt="Map of the project location and nearby places" fill sizes="(min-width: 1024px) 1293px, 185vw" className="object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}
