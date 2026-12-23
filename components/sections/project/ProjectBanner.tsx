"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = { name: [string, string]; location: string; gallery: string[] };

/**
 * Figma: Banner (2802:9641). 800px photo with a bottom gradient, the project name and
 * location, and a thumbnail strip that runs off the right edge. Thumbnails and the
 * carets swap the banner photo.
 */
export function ProjectBanner({ name, location, gallery }: Props) {
  const [active, setActive] = useState(0);
  const stripRef = useRef<HTMLUListElement>(null);
  const thumbs = gallery.slice(1);

  function show(i: number) {
    const next = (i + gallery.length) % gallery.length;
    setActive(next);
    const el = stripRef.current?.children[Math.max(0, next - 1)] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  }

  const caret = "flex size-6 items-center justify-center transition-opacity hover:opacity-70";

  return (
    <section aria-label={`${name.join(" ")} gallery`} className="relative isolate flex h-[640px] flex-col justify-end overflow-hidden text-white lg:h-[800px]">
      {gallery.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={`-z-20 object-cover transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent from-[30.57%] to-black to-[121.71%]" />

      <div className="flex flex-col gap-8 px-4 pb-10 sm:px-8 lg:flex-row lg:items-end lg:gap-[140px] lg:pb-12 lg:pl-[66px] lg:pr-0">
        <div className="flex flex-col gap-6 lg:w-[626px] lg:shrink-0">
          <h1 className="t-h3">
            {name[0]}
            <br />
            {name[1]}
          </h1>
          <p className="t-xxl">{location}</p>
        </div>

        {thumbs.length ? (
          <div className="flex min-w-0 flex-1 items-end gap-6">
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" aria-label="Previous photo" onClick={() => show(active - 1)} className={`${caret} opacity-40`}>
                <Image src="/images/icons/caret-white.svg" alt="" width={24} height={24} className="rotate-90" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => show(active + 1)} className={caret}>
                <Image src="/images/icons/caret-white.svg" alt="" width={24} height={24} className="-rotate-90" />
              </button>
            </div>
            <ul ref={stripRef} className="no-scrollbar flex min-w-0 gap-3 overflow-x-auto">
              {thumbs.map((src, i) => (
                <li key={src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActive(i + 1)}
                    aria-label={`Show photo ${i + 2}`}
                    aria-current={active === i + 1}
                    className={`relative block h-[96px] w-[160px] overflow-hidden rounded-[4px] outline-offset-2 transition-opacity lg:h-[120px] lg:w-[200px] ${active === i + 1 ? "outline-2 outline-white" : "hover:opacity-90"}`}
                  >
                    <Image src={src} alt="" fill sizes="200px" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
