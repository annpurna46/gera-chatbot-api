import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import type { ProjectDetail } from "@/lib/content/projects";

type Props = ProjectDetail["overview"] & { slug: string };

/** Figma: Project Overview (2732:11132) — status badge, headline, summary, actions and the 5-cell facts bar. */
export function ProjectOverview({ slug, status, title, body, brochureUrl, stats }: Props) {
  const enquire = `/contact-us?project=${slug}`;
  return (
    <section aria-label="Overview" className="pt-12 pb-16 lg:pt-16 lg:pb-32">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
          <div className="flex flex-col items-start gap-4 lg:w-[626px] lg:shrink-0">
            <span className="t-s rounded-[8px] border border-accent/30 bg-[#f34119] p-[10px] text-white">{status}</span>
            <h2 className="t-h4 text-text">
              {title[0]}
              <br />
              {title[1]}
            </h2>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-8">
            <p className="t-r text-body">{body}</p>
            <div className="t-l flex flex-wrap items-center gap-x-[72px] gap-y-4 text-text">
              <Link href={brochureUrl || `${enquire}&intent=brochure`} className="flex items-center gap-4 transition-colors hover:text-accent" {...(brochureUrl ? { download: true } : {})}>
                <Image src="/images/icons/v2/download.svg" alt="" width={24} height={24} />
                Download brochure
              </Link>
              <Link href={`${enquire}&intent=availability`} className="flex items-center gap-4 transition-colors hover:text-accent">
                <Image src="/images/icons/v2/circle-check.svg" alt="" width={24} height={24} />
                Check availability
              </Link>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div
              key={s.label}
              className="-mt-px -ml-px flex min-h-[100px] flex-col justify-center border border-[#a4a4a4] bg-white px-3 py-4 first:rounded-tl-[8px] last:rounded-br-[8px] lg:mt-0 lg:first:rounded-bl-[8px] lg:last:rounded-tr-[8px]"
            >
              <dd className="t-xl order-1 whitespace-pre-wrap text-text">{s.value}</dd>
              <dt className="t-s order-2 text-body">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
