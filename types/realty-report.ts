export type Stat = { label: string; value: string; change: string };

export type ZoneRanking = { rank: number; zone: string; value: number; locked?: boolean };

export type PulseMetric = {
  id: string;
  label: string;
  /** Rankings shown for this metric; metrics without public data show a locked list. */
  rankings: ZoneRanking[];
  unit: string;
};

export type Trend = { title: string; body: string; image: string; imageSize: { width: number; height: number; top: number; left: number } };

export type SegmentStat = { value: string; unit?: string; label: string };
export type Segment = {
  name: string;
  range: string;
  tag?: string;
  /** Shown when the row is hovered/focused. Omit until the report data is supplied. */
  details?: { stats: SegmentStat[]; summary: string };
};

export type Audience = { id: string; label: string; heading: string; body: string; image: string; imageAlt: string };

export type ReportCard = { title: string; edition: string; image: string; href: string };

export type InsightCard = { title: string; image: string; href: string };

export type RealtyReportPage = {
  hero: { title: [string, string]; intro: string };
  pulse: {
    title: string;
    intro: [string, string];
    years: number[];
    stats: Stat[];
    metrics: PulseMetric[];
    map: { src: string; alt: string };
  };
  latest: { title: string; edition: string; banner: { src: string; alt: string }; href: string };
  foreword: { eyebrow: string; body: string; downloadHref: string };
  trends: Trend[];
  segments: Segment[];
  audiences: { intro: string; items: Audience[] };
  archives: ReportCard[];
  insights: InsightCard[];
};
