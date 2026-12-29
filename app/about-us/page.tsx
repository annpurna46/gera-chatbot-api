import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Leadership } from "@/components/sections/about/Leadership";
import { Philosophy } from "@/components/sections/about/Philosophy";
import { Timeline } from "@/components/sections/about/Timeline";
import { ButtonLink } from "@/components/ui/Button";
import { about } from "@/lib/content/about";

export const metadata: Metadata = {
  title: "About Us",
  description: "Five decades of outdoing ourselves: Gera Developments, Pune. Our philosophy, leadership, awards and story.",
};

/** Figma: "Gera Developers Digi" > About Us (3956:18365). */
export default function AboutPage() {
  const { hero, intro, csr, awards, life, media } = about;
  return (
    <div className="gb">
      <section aria-labelledby="about-h1" className="relative flex min-h-[560px] items-center overflow-hidden bg-ink text-white lg:h-[800px]">
        <Image src={hero.image} alt="" fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
        <Container className="relative">
          <h1 id="about-h1" className="t-display text-[clamp(40px,5vw,72px)] leading-[1.1]">{hero.title[0]}<br />{hero.title[1]}</h1>
          <p className="t-xl mt-6 max-w-[455px]">{hero.body}</p>
        </Container>
        <div className="absolute right-6 bottom-8 hidden w-[453px] items-center gap-6 rounded-lg bg-[#f3f4f6]/90 p-5 backdrop-blur md:flex lg:right-[86px] lg:bottom-[64px]">
          <Image src={hero.rating.image} alt="" width={140} height={123} className="h-[100px] w-auto" />
          <div className="text-text">
            <p className="text-[clamp(24px,2.2vw,32px)] font-light">{hero.rating.value}</p>
            <p className="t-l mt-2">{hero.rating.label}</p>
          </div>
        </div>
      </section>

      <section className="bg-ice py-16 lg:py-[100px]">
        <Container>
          <p className="mx-auto max-w-[1186px] text-center text-[clamp(22px,2.2vw,32px)] leading-[1.4] font-light text-text">
            {intro.before}<span className="text-accent">{intro.highlight}</span>{intro.after}
          </p>
        </Container>
      </section>

      <Philosophy />
      <Timeline />
      <Leadership />

      <section aria-labelledby="csr-h" className="relative overflow-hidden bg-ink py-16 text-white lg:py-24">
        <Image src={csr.image} alt="" fill sizes="100vw" className="object-cover opacity-70" />
        <div aria-hidden className="absolute inset-0 bg-ink/50" />
        <Container className="relative flex flex-col gap-16 lg:gap-24">
          <div className="flex flex-col gap-4">
            <p className="t-xxl">{csr.eyebrow}</p>
            <h2 id="csr-h" className="t-h3 max-w-[950px]">{csr.title}</h2>
          </div>
          <ul className="grid gap-10 md:grid-cols-3 lg:gap-16">
            {csr.items.map((it) => (
              <li key={it.title} className="flex flex-col gap-3">
                <svg aria-hidden width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 16 16 6l10 10M10 20l6-6 6 6M13 24l3-3 3 3" /></svg>
                <h3 className="t-xxl">{it.title}</h3>
                <p className="t-r">{it.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="awards-h" className="py-16 lg:py-24">
        <Container className="flex flex-col gap-10">
          <h2 id="awards-h" className="t-h2 text-text lg:text-right">{awards.title}</h2>
          <ol className="border-b border-text/15">
            {awards.items.map((a) => (
              <li key={a.n} tabIndex={0} className="group relative grid items-center gap-4 border-t border-text/15 py-8 outline-none lg:grid-cols-[468px_1fr_250px] lg:gap-0">
                <span className="text-[clamp(40px,3.9vw,56px)] leading-none font-light text-text/30 transition-colors duration-300 group-focus-visible:text-text group-hover:text-text">{a.n}</span>
                <h3 className="t-h4s max-w-[404px] text-text">{a.title}</h3>
                <p className="t-r text-text">{a.source}</p>
                {/* Trophy photo from Figma's hover state: fades in over the row, overflowing it above and below. */}
                <Image
                  src={a.trophy.src}
                  alt=""
                  width={a.trophy.w}
                  height={a.trophy.h}
                  sizes="230px"
                  aria-hidden
                  className="pointer-events-none absolute z-10 hidden object-contain opacity-0 transition-all duration-300 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 translate-y-2 lg:block"
                  style={{ left: a.trophy.left, top: a.trophy.top, width: a.trophy.w, height: a.trophy.h }}
                />
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="life-h" className="relative overflow-hidden bg-ink py-20 text-white lg:py-24">
        <Image src={life.image} alt="" fill sizes="100vw" className="object-cover opacity-80" />
        <div aria-hidden className="absolute inset-0 bg-ink/50" />
        <Container className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-4">
            <Image src={life.badge} alt="Great Place To Work certified" width={90} height={150} className="mb-4 h-[150px] w-[90px]" />
            <p className="t-xxl">{life.eyebrow}</p>
            <h2 id="life-h" className="t-h3">{life.title[0]} <br />{life.title[1]}</h2>
          </div>
          <div className="flex w-full max-w-[420px] flex-col gap-4 bg-rail p-8" style={{ background: "var(--color-rail)" }}>
            <h3 className="t-disp-body">{life.card.title}</h3>
            <p className="t-r">{life.card.body}</p>
            <ButtonLink href={life.card.href} tone="light" className="mt-2 w-fit">{life.card.cta}</ButtonLink>
          </div>
        </Container>
      </section>

      <section aria-labelledby="media-h" className="py-16 lg:py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-4">
              <p className="t-xxl text-accent">{media.eyebrow}</p>
              <h2 id="media-h" className="t-h3 text-text">{media.title}</h2>
            </div>
            <ul className="no-scrollbar flex gap-8 overflow-x-auto">
              {media.tabs.map((t, i) => (
                <li key={t} className={`t-xl whitespace-nowrap border-b pb-2 ${i === 0 ? "border-accent text-text" : "border-transparent text-body"}`}>{t}</li>
              ))}
            </ul>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {media.items.map((m) => (
              <li key={m.title}>
                <Link href={m.href} className="group relative block aspect-[4/5] overflow-hidden bg-ink">
                  <Image src={m.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 text-white">
                    <h3 className="t-xxl">{m.title}</h3>
                    <span className="t-l underline underline-offset-4">Explore More</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex justify-center"><ButtonLink href={media.cta.href}>{media.cta.label}</ButtonLink></div>
        </Container>
      </section>
    </div>
  );
}
