import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { AdvantageAccordion } from "@/components/sections/wellness/AdvantageAccordion";
import { Experts } from "@/components/sections/wellness/Experts";
import { Integration } from "@/components/sections/wellness/Integration";
import { wellness } from "@/lib/content/wellness";

export const metadata: Metadata = {
  title: "WellnessCentric™ Homes",
  description: "WellnessCentric™ homes by Gera Developments: designed to restore balance of mind, body and spirit.",
};

const Dot = () => <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />;

/** Figma: "Gera Developers Digi" > WellnessCentric Homes V2 (4064:34926). */
export default function WellnessCentricPage() {
  const { hero, philosophy, framework, sleep, featured } = wellness;
  return (
    <div className="gb">
      <section aria-labelledby="wc-h1" className="relative flex min-h-[560px] items-end overflow-hidden bg-black pb-16 text-white lg:h-[800px] lg:pb-[100px]">
        <Image src={hero.image} alt="" fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <Container className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <h1 id="wc-h1" className="text-[clamp(40px,5vw,72px)] leading-[1.1] font-light">{hero.title[0]}<br />{hero.title[1]}</h1>
            <p className="t-xl mt-6 max-w-[455px]">{hero.body}</p>
          </div>
          <Link href={hero.tile.href} className="group relative block h-[150px] w-[250px] shrink-0 overflow-hidden bg-[#051928]">
            <Image src={hero.tile.image} alt="" fill sizes="250px" className="object-cover opacity-60 transition-opacity group-hover:opacity-80" />
            <span className="absolute bottom-3 left-3 flex flex-col"><span className="t-xxl">{hero.tile.name}</span><span className="t-l underline underline-offset-4">{hero.tile.cta}</span></span>
          </Link>
        </Container>
      </section>

      <section aria-labelledby="ph-h" className="py-16 lg:py-24">
        <Container className="flex flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="t-xxl text-accent">{philosophy.eyebrow}</p>
            <h2 id="ph-h" className="t-h3 text-text">{philosophy.title}</h2>
          </div>
          <ul className="grid w-full gap-5 md:grid-cols-3">
            {philosophy.items.map((it) => (
              <li key={it.n} className="flex min-h-[280px] flex-col justify-between bg-ice p-6">
                <div className="flex items-start justify-between">
                  <span className="text-[40px] leading-none font-light text-text">{it.n}</span>
                  <span className="t-s text-accent">{it.tag}</span>
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="t-h4 text-text">{it.title}</h3>
                  <p className="t-r text-body">{it.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Experts />

      <section aria-labelledby="nss-h" className="bg-ice py-16 lg:py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <p className="t-xxl text-accent">{framework.eyebrow}</p>
            <h2 id="nss-h" className="t-h3 text-text">{framework.title}</h2>
          </div>
          <ul className="grid gap-10 md:grid-cols-3 lg:ml-[377px] lg:max-w-[760px]">
            {framework.items.map((it) => (
              <li key={it.title} className="flex flex-col gap-3">
                <svg aria-hidden width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 16 16 6l10 10M10 20l6-6 6 6M13 24l3-3 3 3" /></svg>
                <h3 className="t-h4s text-text">{it.title}</h3>
                <p className="t-r text-body">{it.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Integration />

      <section aria-labelledby="sleep-h" className="py-16 lg:py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <p className="t-xxl text-accent">{sleep.eyebrow}</p>
            <h2 id="sleep-h" className="t-h3 text-text">{sleep.title}</h2>
          </div>
          <div className="grid gap-10 lg:grid-cols-[569px_1fr] lg:gap-[48px]">
            <figure className="relative aspect-[569/644] overflow-hidden bg-ink text-white">
              <Image src={sleep.image} alt="" fill sizes="(min-width: 1024px) 569px, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <figcaption className="absolute bottom-6 left-6"><p className="t-xxl">{sleep.caption.title}</p><p className="t-l text-[#ff8d38]">{sleep.caption.sub}</p></figcaption>
            </figure>
            <div className="flex flex-col">
              {sleep.groups.map((g) => (
                <div key={g.title} className="flex flex-col gap-5 border-b border-text/15 py-8 first:pt-0 last:border-b-0">
                  <h3 className="t-h4s text-text">{g.title}</h3>
                  <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {g.items.map((it) => (
                      <li key={it} className="t-l flex items-start gap-3 text-body"><span className="mt-2"><Dot /></span>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="fw-h" className="bg-ice py-16 lg:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <p className="t-xxl text-accent">{featured.eyebrow}</p>
            <h2 id="fw-h" className="t-h3 text-text">{featured.title}</h2>
            <p className="t-xl text-body">{featured.intro}</p>
          </div>
          <Link href={featured.cta.href} className="group relative block aspect-[1186/680] overflow-hidden bg-ink text-white">
            <Image src={featured.image} alt="" fill sizes="(min-width: 1280px) 1186px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute inset-x-6 bottom-6 flex flex-col justify-between gap-4 border-t border-white/40 pt-4 md:inset-x-10 md:flex-row md:items-end">
              <div><p className="t-disp-body">{featured.name}</p><p className="t-xl text-[#ff8d38]">{featured.place}</p></div>
              <div className="flex items-end gap-10"><p className="t-xl hidden max-w-[258px] md:block">{featured.blurb}</p><span className="t-l underline underline-offset-4">{featured.cta.label}</span></div>
            </div>
          </Link>
        </Container>
      </section>

      <AdvantageAccordion />
    </div>
  );
}
