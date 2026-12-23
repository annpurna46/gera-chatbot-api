import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import type { RealtyReportPage } from "@/types/realty-report";

/** Figma: The Big Picture — Foreword (1910:4012). Right-aligned 836px column. */
export function Foreword({ foreword }: { foreword: RealtyReportPage["foreword"] }) {
  return (
    <section aria-labelledby="foreword-title" className="pb-16 lg:pb-20">
      <Container className="flex justify-end">
        <div className="flex w-full max-w-[836px] flex-col gap-12">
          <div className="flex flex-col gap-6">
            <h2 id="foreword-title" className="type-eyebrow">{foreword.eyebrow}</h2>
            <p className="type-h4 text-text capitalize">{foreword.body}</p>
          </div>
          <ButtonLink href={foreword.downloadHref} className="w-[219px]">
            Download Report
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
