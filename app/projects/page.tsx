import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PropertyFinder } from "@/components/forms/PropertyFinder";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { finder, listingPage, projects, type ProjectSummary } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Residential projects by Gera Developments in Pune and San Francisco, including ChildCentric® and WellnessCentric™ homes.",
};

type SearchParams = Record<string, string | string[] | undefined>;

function matches(p: ProjectSummary, f: Record<string, string | undefined>) {
  if (f.segment && !p.segments.includes(f.segment as ProjectSummary["segments"][number])) return false;
  if (f.city && p.city !== f.city) return false;
  if (f.type && p.type !== f.type) return false;
  if (f.config && !p.config.startsWith(f.config.replace(/\s*BHK$/i, ""))) return false;
  if (f.possession && p.status !== f.possession) return false;
  return true;
}

function pageHref(f: Record<string, string | undefined>, page: number) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...f, page: page > 1 ? String(page) : undefined })) if (v) q.set(k, v);
  const s = q.toString();
  return s ? `/projects?${s}` : "/projects";
}

/** Figma: "Gera Project Listing Page" (2746:13649). Filters and paging live in the URL. */
export default async function ProjectsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" && sp[k] ? (sp[k] as string) : undefined);
  const filters = { segment: one("segment"), city: one("city"), type: one("type"), config: one("config"), possession: one("possession") };

  const list = projects.filter((p) => matches(p, filters));
  const pages = Math.max(1, Math.ceil(list.length / listingPage.perPage));
  const page = Math.min(pages, Math.max(1, Number(one("page")) || 1));
  const shown = list.slice((page - 1) * listingPage.perPage, page * listingPage.perPage);

  return (
    <div className="pt-16 pb-16 lg:pt-32 lg:pb-32">
      <Container className="flex flex-col gap-20 lg:gap-40">
        <header className="flex flex-col items-end gap-6">
          <h1 className="t-display w-full text-text">{listingPage.title}</h1>
          <p className="t-xl max-w-[763px] text-body">{listingPage.intro}</p>
        </header>

        <section aria-label="Projects" className="flex flex-col items-center gap-14">
          <nav aria-label="Project type" className="no-scrollbar w-full max-w-[1028px] overflow-x-auto">
            <ul className="flex min-w-max gap-6 border-b-2 border-text/30 sm:gap-16">
              {listingPage.tabs.map((t) => {
                const active = (filters.segment ?? "") === t.value;
                return (
                  <li key={t.label} className="-mb-[2px] px-2 sm:w-[300px] sm:px-0">
                    <Link
                      href={pageHref({ ...filters, segment: t.value || undefined }, 1)}
                      aria-current={active ? "page" : undefined}
                      className={`t-disp-body flex h-[60px] items-center justify-center border-b-2 text-center whitespace-nowrap transition-colors ${active ? "border-text text-text" : "border-transparent text-text/70 hover:text-text"}`}
                    >
                      {t.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="w-full">
            <PropertyFinder title={finder.title} filters={finder.filters} values={filters} keep={{ segment: filters.segment }} />
          </div>

          {shown.length ? (
            <ul className="grid w-full grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-20">
              {shown.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="t-xl py-10 text-center text-body">
              No projects match these filters. <Link href="/projects" className="underline underline-offset-4">Show all projects</Link>
            </p>
          )}

          {pages > 1 ? (
            <nav aria-label="Pagination" className="flex items-center gap-8">
              <PageArrow href={page > 1 ? pageHref(filters, page - 1) : undefined} dir="prev" />
              <ol className="t-l flex items-center gap-8">
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <li key={n}>
                    <Link href={pageHref(filters, n)} aria-current={n === page ? "page" : undefined} className={n === page ? "text-text" : "text-body/60 hover:text-text"}>
                      {n}
                    </Link>
                  </li>
                ))}
              </ol>
              <PageArrow href={page < pages ? pageHref(filters, page + 1) : undefined} dir="next" />
            </nav>
          ) : null}
        </section>
      </Container>
    </div>
  );
}

function PageArrow({ href, dir }: { href?: string; dir: "prev" | "next" }) {
  const icon = <Image src="/images/icons/caret-black.svg" alt="" width={24} height={24} className={dir === "prev" ? "rotate-90" : "-rotate-90"} />;
  const label = dir === "prev" ? "Previous page" : "Next page";
  return href ? (
    <Link href={href} aria-label={label} className="transition-opacity hover:opacity-70">{icon}</Link>
  ) : (
    <span aria-hidden className="opacity-20">{icon}</span>
  );
}
