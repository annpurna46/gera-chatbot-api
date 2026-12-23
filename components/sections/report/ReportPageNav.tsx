"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";

export const reportSections = [
  { id: "market-pulse", label: "Pune Market Pulse" },
  { id: "latest-prrr", label: "Latest PRRR" },
  { id: "key-trends", label: "Key Trends" },
  { id: "segment-snapshot", label: "Segment Snapshot" },
  { id: "takeaway", label: "Takeaway" },
  { id: "archives", label: "Archives" },
  { id: "get-report", label: "Download" },
] as const;

/** Sticky in-page navigation (Figma: Page Nav 1910:4157), highlights the section in view. */
export function ReportPageNav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const els = reportSections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur lg:top-0">
      <Container>
        <ul className="no-scrollbar flex gap-8 overflow-x-auto py-6 lg:gap-14 lg:pl-2">
          {reportSections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={`text-[16px] leading-6 font-medium whitespace-nowrap transition-colors hover:text-accent ${active === s.id ? "text-accent" : "text-text"}`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
