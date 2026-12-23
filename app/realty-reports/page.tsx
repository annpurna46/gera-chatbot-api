import type { Metadata } from "next";
import { ReportDownloadForm } from "@/components/forms/ReportDownloadForm";
import { AudienceTakeaway } from "@/components/sections/report/AudienceTakeaway";
import { Foreword } from "@/components/sections/report/Foreword";
import { KeyTrends } from "@/components/sections/report/KeyTrends";
import { LatestReport } from "@/components/sections/report/LatestReport";
import { MarketPulse } from "@/components/sections/report/MarketPulse";
import { ReportArchives } from "@/components/sections/report/ReportArchives";
import { ReportHero } from "@/components/sections/report/ReportHero";
import { ReportPageNav } from "@/components/sections/report/ReportPageNav";
import { SegmentSnapshot } from "@/components/sections/report/SegmentSnapshot";
import { TrendingInsights } from "@/components/sections/report/TrendingInsights";
import { realtyReportPage as page } from "@/lib/content/realty-report";

export const metadata: Metadata = {
  title: "Pune Residential Realty Report",
  description: "Pune's most complete real estate intelligence hub: every Gera Pune Residential Realty Report, 10,000+ data points and interactive micro-market insights.",
};

/** Realty Reports landing page — Figma "Report LP" (1751:9156). */
export default function RealtyReportsPage() {
  const reportOptions = [`${page.latest.title} (January 2026)`, ...page.archives.map((r) => `${r.title} (${r.edition.split(" | ")[0]})`)];

  return (
    <>
      <ReportHero hero={page.hero} />
      <ReportPageNav />
      <MarketPulse pulse={page.pulse} />
      <LatestReport latest={page.latest} />
      <Foreword foreword={page.foreword} />
      <KeyTrends trends={page.trends} />
      <SegmentSnapshot segments={page.segments} />
      <AudienceTakeaway audiences={page.audiences} />
      <ReportArchives reports={page.archives} />
      <ReportDownloadForm reports={reportOptions} />
      <TrendingInsights insights={page.insights} />
    </>
  );
}
