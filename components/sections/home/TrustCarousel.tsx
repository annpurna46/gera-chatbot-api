"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import type { TrustSlide } from "@/lib/content/home";

/**
 * Figma: "trust" (1486:2678). Three slides that auto-advance: text column with a
 * vertical progress rail, a wide photo on the right and an inset photo overlapping it.
 * The images move vertically between slides, as the stacked columns in Figma suggest.
 */
type Props = { slides: TrustSlide[]; eyebrow?: string; title?: [string, string]; cta?: { label: string; href: string } };

export function TrustCarousel({ slides, eyebrow, title, cta }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const track = 395;
  const thumb = 144;
  const thumbTop = slides.length > 1 ? (index * (track - thumb)) / (slides.length - 1) : 0;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Gera firsts"
      className="py-16 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Container className="flex flex-col gap-14">
        {title ? (
          <div className="flex flex-col items-center gap-6 text-center">
            {eyebrow ? <p className="t-xxl text-accent">{eyebrow}</p> : null}
            <h2 className="t-h1 text-text">
              {title[0]}
              <br />
              {title[1]}
            </h2>
          </div>
        ) : null}
        <div className="flex flex-col items-center gap-8">
        <div className="relative flex w-full flex-col gap-10 lg:h-[700px] lg:flex-row lg:items-center">
          {/* Progress rail: one click target per slide */}
          <div className="absolute top-[21.86%] left-0 hidden h-[395px] w-[5px] bg-[rgba(18,56,120,0.25)] lg:block">
            <span className="absolute left-0 w-[5px] bg-[#123878] transition-[top] duration-700" style={{ top: thumbTop, height: thumb }} />
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Show slide ${i + 1}: ${s.title}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className="absolute left-[-8px] w-[21px]"
                style={{ top: (i * track) / slides.length, height: track / slides.length }}
              />
            ))}
          </div>

          <div className="relative min-h-[300px] lg:ml-[42px] lg:w-[362px] lg:shrink-0" aria-live="polite">
            {slides.map((s, i) => (
              <div
                key={s.title}
                aria-hidden={i !== index}
                className={`flex flex-col gap-8 text-text transition-all duration-700 ${i === index ? "relative opacity-100" : "pointer-events-none absolute inset-0 translate-y-6 opacity-0"}`}
              >
                <h2 className="font-[family-name:var(--font-futura)] text-[40px] leading-[1.15] font-light tracking-[0.02em] capitalize md:text-[56px] md:leading-[64px]">{s.title}</h2>
                <p className="font-[family-name:var(--font-futura)] text-[18px] leading-7 font-medium tracking-[0.02em] md:text-[20px]">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="relative h-[420px] md:h-[560px] lg:absolute lg:flex-1 lg:inset-y-0 lg:right-0 lg:left-[40.75%] lg:h-auto">
            {/* Wide image */}
            <div className="absolute inset-y-0 right-0 left-[24.4%] overflow-hidden rounded-[4px]">
              {slides.map((s, i) => (
                <Image
                  key={s.wide}
                  src={s.wide}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 550px, 75vw"
                  className={`object-cover transition-all duration-700 ${i === index ? "translate-y-0 opacity-100" : i < index ? "-translate-y-8 opacity-0" : "translate-y-8 opacity-0"}`}
                />
              ))}
            </div>
            {/* Inset image, overlapping the wide one */}
            <div className="absolute top-[19.57%] left-0 aspect-[360/456] w-[49.5%] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
              {slides.map((s, i) => (
                <Image
                  key={s.inset}
                  src={s.inset}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, 50vw"
                  className={`object-cover transition-all duration-700 ${i === index ? "translate-y-0 opacity-100" : i < index ? "translate-y-8 opacity-0" : "-translate-y-8 opacity-0"}`}
                />
              ))}
            </div>
          </div>

          {/* Mobile dots */}
          <div className="flex gap-2 lg:hidden">
            {slides.map((s, i) => (
              <button key={s.title} type="button" aria-label={`Show slide ${i + 1}`} onClick={() => setIndex(i)} className={`h-1 w-10 ${i === index ? "bg-[#123878]" : "bg-[rgba(18,56,120,0.25)]"}`} />
            ))}
          </div>
        </div>
        {cta ? (
          <ButtonLink href={cta.href} className="w-[232px]">
            {cta.label}
          </ButtonLink>
        ) : null}
        </div>
      </Container>
    </section>
  );
}
