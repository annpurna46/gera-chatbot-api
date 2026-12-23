"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";

/** ™ / ® at 64.5% of the line size, as in Figma. The fallback face sets ® low, so it is raised to sit like ™. */
const Mark = ({ children }: { children: ReactNode }) => (
  <span className={`text-[0.645em] ${children === "®" ? "relative -top-[0.45em]" : ""}`}>{children}</span>
);

function Chip({ icon, tone }: { icon: string; tone: "blue" | "light" }) {
  return (
    <span className={`flex rounded-full border p-3 ${tone === "blue" ? "border-[#3e5ba9]" : "border-ice"}`}>
      <Image src={`/images/icons/v2/${icon}.svg`} alt="" width={32} height={32} />
    </span>
  );
}

const wellnessFeatures = [
  { title: "Mind", body: "Meditation zones, silent pods and spa spaces to switch off.", image: "/images/home/v2/wwc-mind.png" },
  { title: "Body", body: "Yoga, Pilates, aqua aerobics, nutrition and personal coaching on campus.", image: "/images/home/v2/wwc-body.png" },
  { title: "Spirit", body: "Green, open community spaces and homes filled with daylight.", image: "/images/home/v2/wwc-spirit.png" },
];
const habitTiers = [
  { title: "Nudge", body: "Design that gently prompts healthier choices." },
  { title: "Support", body: "Experts and programmes on hand, every day." },
  { title: "Sustain", body: "Personalised, flexible plans that last." },
];
const childStats = [
  { value: "2014", label: "Pioneered by Gera" },
  { value: "4000+", label: "Families" },
  { value: "9", label: "Pro academies" },
];

/**
 * Figma: "WWC/Track — 6 panels" (2789:16482) with keyframes 2596:1996–2596:2488.
 * On desktop the section pins and the 6-panel track slides left as the page scrolls;
 * the chapter links jump to their panel. Below lg the panels stack.
 */
export function WhatWeCreate({ brandFilmUrl = "" }: { brandFilmUrl?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const layout = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) {
      setHeight(null);
      track.style.transform = "";
      return;
    }
    const dist = track.scrollWidth - track.clientWidth;
    setHeight(dist + window.innerHeight);
  }, []);

  useEffect(() => {
    layout();
    window.addEventListener("resize", layout);
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const section = sectionRef.current;
        const track = trackRef.current;
        if (!section || !track || !window.matchMedia("(min-width: 1024px)").matches) return;
        const rect = section.getBoundingClientRect();
        const dist = track.scrollWidth - track.clientWidth;
        const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)));
        track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [layout]);

  /** Scroll the page so panel `id` sits at the left edge of the pinned track. */
  function goTo(id: string) {
    const section = sectionRef.current;
    const track = trackRef.current;
    const panel = document.getElementById(id);
    if (!section || !track || !panel) return;
    if (!height) return panel.scrollIntoView({ behavior: "smooth" });
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + panel.offsetLeft, behavior: "smooth" });
  }

  const panel = "relative flex shrink-0 flex-col overflow-hidden px-4 py-16 sm:px-8 lg:h-full lg:px-20";

  return (
    <section ref={sectionRef} aria-labelledby="wwc-title" className="relative bg-white" style={height ? { height } : undefined}>
      <div className="lg:sticky lg:top-0 lg:h-screen lg:max-h-[900px] lg:min-h-[700px] lg:overflow-hidden">
        <div ref={trackRef} className="flex flex-col will-change-transform lg:h-full lg:flex-row">
          {/* 01 Intro */}
          <div className={`${panel} justify-between gap-12 bg-white lg:w-[726px] lg:py-[clamp(64px,13.3vh,120px)] lg:pr-[72px] lg:pl-[66px]`}>
            <div className="flex flex-col gap-7">
              <p className="t-xxl text-accent">What We Create</p>
              <h2 id="wwc-title" className="t-h2 text-text">We Don’t Just Build Homes. We Outdo Them.</h2>
              <p className="t-xl text-body">
                Two ideas, one belief: a home should actively shape how you live.
                <br className="hidden lg:block" /> Explore the concepts behind Gera&apos;s most loved communities.
              </p>
            </div>
            <ul className="t-xl flex flex-col gap-[18px]">
              <li className="border-b border-[#dce5ee] pb-[14px]">
                <button type="button" onClick={() => goTo("wwc-wellness")} className="flex items-baseline gap-4 text-text hover:text-ink">
                  <span className="text-accent">01</span>
                  <span>WellnessCentric Homes<Mark>™</Mark></span>
                </button>
              </li>
              <li className="border-b border-[#dce5ee] pb-[14px]">
                <button type="button" onClick={() => goTo("wwc-childcentric")} className="flex items-baseline gap-4 text-text hover:text-ink">
                  <span className="text-accent">02</span>
                  <span>ChildCentric<Mark>®</Mark> Homes</span>
                </button>
              </li>
            </ul>
            <p className="t-l hidden whitespace-pre text-ink lg:block" style={{ letterSpacing: 0 }}>{"Scroll To Explore  →"}</p>
          </div>

          {/* 02 WellnessCentric — concept */}
          <div id="wwc-wellness" className={`${panel} gap-10 bg-ice lg:w-[1100px] lg:flex-row lg:items-end lg:gap-16 lg:py-[clamp(64px,13.3vh,120px)]`}>
            <div className="flex flex-1 flex-col justify-end gap-10 lg:gap-16">
              <div className="flex flex-col gap-6">
                <p className="t-xxl text-accent">WellnessCentric Homes<Mark>™</Mark></p>
                <h3 className="t-h3 text-text">Wellness, Built Into The Walls.</h3>
                <p className="t-xl text-body">Most of us want to live well but struggle to keep it up. Gera calls that gap wellness inertia, and designs homes that close it, so well-being becomes part of everyday life.</p>
              </div>
              <div className="flex gap-6">
                <Chip icon="storm" tone="blue" />
                <Chip icon="meditation" tone="blue" />
                <Chip icon="lotus" tone="blue" />
              </div>
            </div>
            <div className="relative aspect-[460/660] w-full overflow-hidden rounded-[4px] lg:aspect-auto lg:h-[min(660px,73vh)] lg:w-[460px] lg:shrink-0">
              <Image src="/images/home/v2/wwc-wellness.png" alt="" fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
            </div>
          </div>

          {/* 03 WellnessCentric — features */}
          <div className={`${panel} gap-10 bg-ice lg:w-[1240px] lg:pt-[clamp(56px,12.2vh,110px)] lg:pb-[clamp(40px,8vh,72px)]`}>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="flex flex-col gap-4">
                <p className="t-xxl text-accent">Designed Around Mind, Body &amp; Spirit</p>
                <h3 className="t-h3 max-w-[620px] text-text">Wellness You Live, Not Schedule.</h3>
              </div>
              <p className="t-xl max-w-[360px] text-body">Architecture, expert programmes and community, working together every day.</p>
            </div>
            <ul className="grid gap-7 md:grid-cols-3">
              {wellnessFeatures.map((f) => (
                <li key={f.title} className="flex flex-col overflow-hidden rounded-[4px] bg-white">
                  <div className="relative h-[220px] lg:h-[min(220px,24vh)]">
                    <Image src={f.image} alt="" fill sizes="(min-width: 1024px) 345px, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-col gap-[10px] px-6 pt-6 pb-7">
                    <h4 className="t-xxl text-text">{f.title}</h4>
                    <p className="t-r text-body">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-6 border-t border-[#c2d0dd] pt-6 lg:flex-row lg:gap-10">
              <p className="t-xxl flex-1 text-text">The 3-Tier Habit Infrastructure</p>
              {habitTiers.map((t) => (
                <div key={t.title} className="flex flex-col gap-[6px] lg:w-[240px]">
                  <p className="t-xl text-text">{t.title}</p>
                  <p className="t-r text-body">{t.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 04 WellnessCentric — Hrithik Roshan */}
          <div className={`${panel} isolate bg-ice lg:w-[1320px] lg:pt-[clamp(56px,12.2vh,110px)] lg:pb-[120px]`}>
            <div aria-hidden className="pointer-events-none absolute top-[-213px] left-[-824px] -z-10 h-[1116px] w-[2937px] opacity-30 mix-blend-multiply">
              <Image src="/images/home/v2/wwc-petal.png" alt="" fill sizes="2937px" className="object-cover" />
            </div>
            <div className="relative -z-10 order-last mt-10 aspect-[1227/573] w-full lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[573px] lg:w-[1227px] lg:-translate-x-1/2 lg:aspect-auto">
              <Image src="/images/home/v2/wwc-hrithik.png" alt="Hrithik Roshan, Gera brand ambassador" fill sizes="(min-width: 1024px) 1227px, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-10 lg:gap-[60px]">
              <div className="flex flex-col gap-7">
                <p className="t-xxl text-accent">Hrithik Roshan · Brand Ambassador</p>
                <p className="t-h3 text-text">“Welcome to a home that fuels your body, restores your mind, and lifts your spirit”</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button type="button" onClick={() => dialogRef.current?.showModal()} className="flex items-center gap-2 rounded-full bg-[rgba(208,208,208,0.1)] p-4 font-[family-name:var(--font-futura)] text-[18px] leading-[26px] font-medium text-ink transition-colors hover:bg-[rgba(208,208,208,0.3)]">
                  Watch the video
                  <Image src="/images/icons/v2/play-dark.svg" alt="" width={18} height={18} />
                </button>
                <ButtonLink href="/wellnesscentric-homes">Explore WellnessCentric Homes™</ButtonLink>
              </div>
            </div>
          </div>

          {/* 05 ChildCentric — concept */}
          <div id="wwc-childcentric" className={`${panel} gap-10 bg-brand text-white lg:w-[1240px] lg:flex-row lg:items-end lg:gap-16 lg:py-[clamp(56px,11.1vh,100px)]`}>
            <div className="flex flex-1 flex-col justify-end gap-10 lg:gap-16">
              <div className="flex flex-col gap-[26px]">
                <p className="t-xxl">ChildCentric<Mark>®</Mark> Homes</p>
                <h3 className="t-h3">Their Passion, Right At Your Doorstep.</h3>
                <p className="t-xl max-w-[500px]">Homes designed around how children grow, with world-class coaching inside the gates, so parents spend less time on the road and more time cheering from the sidelines.</p>
                <dl className="flex gap-6 border-t border-[#ddd3c3] pt-[26px]">
                  {childStats.map((s) => (
                    <div key={s.label} className="flex flex-1 flex-col gap-[6px]">
                      <dd className="t-h4 order-1">{s.value}</dd>
                      <dt className="t-r order-2">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="flex flex-wrap gap-6">
                {["swimming", "dancing", "mic", "sports", "reading"].map((i) => (
                  <Chip key={i} icon={i} tone="light" />
                ))}
              </div>
            </div>
            <div className="relative aspect-[460/680] w-full overflow-hidden rounded-[4px] lg:aspect-auto lg:h-[min(680px,75vh)] lg:w-[460px] lg:shrink-0">
              <Image src="/images/home/v2/wwc-childcentric.png" alt="" fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
            </div>
          </div>

          {/* 06 ChildCentric — academies & mentors */}
          <div className={`${panel} gap-9 bg-brand text-white lg:w-[1358px] lg:pr-0 lg:pl-[66px] lg:pt-[clamp(56px,11.1vh,100px)] lg:pb-0`}>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:pr-16">
              <div className="flex flex-col gap-4">
                <p className="t-xxl">On-Campus Academies</p>
                <h3 className="t-h3 max-w-[720px]">Academies Mentored By Legends.</h3>
              </div>
              <div className="flex flex-col gap-8 lg:items-end">
                <p className="t-xl max-w-[420px] text-[#d5dde8] lg:text-right">Professional coaching in sports and performing arts, inside the safety of your own community.</p>
                <ButtonLink href="/childcentric-homes" tone="light" className="w-fit">
                  Explore ChildCentric<Mark>®</Mark> Homes
                </ButtonLink>
              </div>
            </div>
            <div className="relative aspect-[1360/579] w-full overflow-hidden rounded-[4px] bg-[#2a3550] lg:aspect-auto lg:min-h-0 lg:flex-1">
              <Image src="/images/home/v2/wwc-mentors.png" alt="Gera academy mentors" fill sizes="(min-width: 1024px) 1360px, 100vw" className="object-cover object-[50%_20%]" />
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto w-[min(960px,92vw)] bg-black p-0 text-white backdrop:bg-black/80"
      >
        <button type="button" onClick={() => dialogRef.current?.close()} className="absolute top-2 right-3 z-10 text-[28px] leading-none" aria-label="Close">
          ×
        </button>
        {brandFilmUrl ? (
          <iframe src={brandFilmUrl} title="WellnessCentric Homes with Hrithik Roshan" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="block aspect-video w-full" />
        ) : (
          <p className="p-10 text-center text-[18px]">
            The video is coming soon. <Link href="/wellnesscentric-homes" className="underline">Explore WellnessCentric Homes</Link>
          </p>
        )}
      </dialog>
    </section>
  );
}
