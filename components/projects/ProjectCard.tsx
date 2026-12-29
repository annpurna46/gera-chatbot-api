import Image from "next/image";
import Link from "next/link";
import type { ProjectSummary } from "@/lib/content/projects";

/**
 * Figma: listing card (2746:14966). 396×500 photo, pin + location, name,
 * status | price | configuration with hairline separators, underlined "View Project".
 */
export function ProjectCard({ project: p }: { project: ProjectSummary }) {
  const href = `/projects/${p.slug}`;
  const facts = [p.price, p.config];
  return (
    <article className="group flex flex-col gap-6">
      <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-[396/500] overflow-hidden rounded-[4px] bg-surface">
        <span className="t-s absolute top-3 left-3 z-10 rounded-[2px] bg-accent px-3 py-1.5 text-white uppercase">{p.status}</span>
        <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 396px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      </Link>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2">
          <p className="t-r flex items-center gap-2 text-body/80">
            <Image src="/images/icons/v2/pin.svg" alt="" width={12} height={18} />
            {p.location}
          </p>
          <h3 className="t-l text-text">{p.name}</h3>
        </div>
        <ul className="t-r flex flex-wrap items-stretch gap-2 text-body">
          {facts.map((f, i) => (
            <li key={f} className="flex items-stretch gap-2 whitespace-nowrap">
              {i > 0 ? <span aria-hidden className="w-px bg-body/40" /> : null}
              {f}
            </li>
          ))}
        </ul>
      </div>
      <Link href={href} className="t-l w-fit text-ink underline decoration-1 underline-offset-4 transition-colors hover:text-accent">
        View Project<span className="sr-only">: {p.name}</span>
      </Link>
    </article>
  );
}
