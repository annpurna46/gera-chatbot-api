import type { Metadata } from "next";
import { FaqAccordion } from "@/components/sections/home/FaqAccordion";
import { HomeCta } from "@/components/sections/home/HomeCta";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { IntelligenceInsights } from "@/components/sections/home/IntelligenceInsights";
import { IntroGallery } from "@/components/sections/home/IntroGallery";
import { ProjectsShowcase } from "@/components/sections/home/ProjectsShowcase";
import { StatsBar } from "@/components/sections/home/StatsBar";
import { TrustCarousel } from "@/components/sections/home/TrustCarousel";
import { WhatWeCreate } from "@/components/sections/home/WhatWeCreate";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { home } from "@/lib/content/home";

export const metadata: Metadata = {
  title: { absolute: "Gera Developments | Let's Outdo" },
  description: "50+ years of customer-first real estate in Pune and Goa: WellnessCentric™ and ChildCentric® homes, India’s first 7-year warranty, and 25+ communities developed.",
};

/** Homepage — Figma "Gera Homepage V2" (2789:15822, 04/11/26 desktop mockups). */
export default function HomePage() {
  return (
    <>
      <HomeHero {...home.hero} />
      <StatsBar stats={home.stats} />
      <WhatWeCreate />
      <ProjectsShowcase {...home.projects} />
      <IntroGallery {...home.intro} />
      <TrustCarousel slides={home.trust} eyebrow={home.gera.eyebrow} title={home.gera.title} cta={home.gera.cta} />
      <Testimonials {...home.testimonials} />
      <IntelligenceInsights {...home.insights} />
      <HomeCta title={[home.cta.title[0], home.cta.title[1]]} image={home.cta.image} href={home.cta.href} />
      <FaqAccordion {...home.faqs} />
    </>
  );
}
