import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FaqAccordion } from "@/components/sections/home/FaqAccordion";
import { HomeCta } from "@/components/sections/home/HomeCta";
import { AcademiesShowcase } from "@/components/sections/project/AcademiesShowcase";
import { PaymentPlans } from "@/components/sections/project/PaymentPlans";
import { ProjectAdvantages } from "@/components/sections/project/ProjectAdvantages";
import { ProjectAmenities } from "@/components/sections/project/ProjectAmenities";
import { ProjectBanner } from "@/components/sections/project/ProjectBanner";
import { ProjectConnectivity } from "@/components/sections/project/ProjectConnectivity";
import { ProjectHighlights } from "@/components/sections/project/ProjectHighlights";
import { ProjectOverview } from "@/components/sections/project/ProjectOverview";
import { ProjectPlans } from "@/components/sections/project/ProjectPlans";
import { ProjectProgress } from "@/components/sections/project/ProjectProgress";
import { Testimonials } from "@/components/sections/shared/Testimonials";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { home } from "@/lib/content/home";
import { moreProjects, projectDetails, projects } from "@/lib/content/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(projectDetails).map((slug) => ({ slug }));
}

// Only projects with detail content get a page; other slugs 404 until the CMS supplies them.
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projectDetails[slug];
  if (!p) return {};
  const name = p.name.join(" ").replace(/\s+/g, " ");
  return { title: `${name}, ${p.location}`, description: p.overview.body };
}

/** Figma: "Gera Project Detail Page" (2716:9546, 04/11/26 mockups). */
export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const p = projectDetails[slug];
  if (!p) notFound();
  const more = moreProjects.slugs.map((s) => projects.find((x) => x.slug === s)).filter((x) => x !== undefined);

  return (
    <div className="gb">
      <ProjectBanner name={p.name} location={p.location} gallery={p.gallery} />
      <ProjectOverview slug={slug} {...p.overview} />
      <ProjectHighlights {...p.highlights} />
      <AcademiesShowcase {...p.academies} />
      <ProjectPlans slug={slug} {...p.plans} />
      <ProjectAmenities {...p.amenities} />
      <ProjectAdvantages {...p.advantages} />
      <ProjectConnectivity {...p.connectivity} />
      <ProjectProgress {...p.progress} />
      <PaymentPlans slug={slug} {...p.payment} />
      <Testimonials {...home.testimonials} />
      <FaqAccordion {...home.faqs} />
      <HomeCta title={[home.cta.title[0], home.cta.title[1]]} image={home.cta.image} href={`/contact-us?project=${slug}`} />
      <section aria-labelledby="more-projects-title" className="py-16 lg:py-32">
        <Container className="flex flex-col gap-14">
          <SplitHeading id="more-projects-title" title={moreProjects.title} intro={moreProjects.intro} />
          <ul className="grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <ProjectCard project={m} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
