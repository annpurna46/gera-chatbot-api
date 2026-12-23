import type { RealtyReportPage } from "@/types/realty-report";

/**
 * Realty Reports landing page content, as shown in Figma (node 1751:9156).
 * Static for now; the CMS already models these (realty_report CPT + Realty
 * Reports page fields), so this moves to lib/graphql once content is entered.
 * Items marked COPY PENDING are placeholders the Figma file does not supply.
 */
export const realtyReportPage: RealtyReportPage = {
  hero: {
    title: ["Pune's Most Complete", "Real Estate Intelligence Hub"],
    intro: "Every report we've ever published. 10,000+ Data Points. Interactive insights. All in one place — free to access.",
  },
  pulse: {
    title: "How Every Pune Zone Is Actually Performing",
    intro: ["Live data · 10 micro-markets · Gera Developers Intelligence · 15 years of history.", "Submit once — access everything."],
    years: [2026],
    stats: [
      { label: "Avg. Price / sq.ft.", value: "₹8,240", change: "↑ +13.6% YoY" },
      { label: "Units Sold", value: "98,740", change: "↑ +5.6%" },
      { label: "Inventory Overhang", value: "9.4 mo", change: "↓ from 10.6" },
      { label: "New Launches", value: "71,200", change: "↑ +4.7%" },
      { label: "Top Growth Zone", value: "Wagholi", change: "+23% YoY" },
    ],
    metrics: [
      {
        id: "price-growth",
        label: "Price Growth (YoY %)",
        unit: "%",
        rankings: [
          { rank: 10, zone: "Deccan-Shivajinagar", value: 5 },
          { rank: 9, zone: "NIBM-Katraj", value: 7 },
          { rank: 8, zone: "Kondhwa-Undri", value: 8 },
          { rank: 7, zone: "Pimpri-Chinchwad", value: 8, locked: true },
          { rank: 6, zone: "Aundh-Pimple Saudagar", value: 12, locked: true },
        ],
      },
      { id: "avg-price", label: "Avg. Price / sq.ft.", unit: "", rankings: [] },
      { id: "sales-volume", label: "Sales Volume", unit: "", rankings: [] },
      { id: "inventory", label: "Inventory Overhang", unit: "", rankings: [] },
    ],
    map: { src: "/images/report/zone-map.png", alt: "Heat map of Pune micro-markets by year-on-year price growth, from low (Deccan) to high (Wagholi)" },
  },
  latest: {
    title: "The 15th Pune Residential Realty Report",
    edition: "VOLUME 15  |  ISSUE 1  |  JANUARY 2026",
    banner: { src: "/images/report/latest-report-banner.png", alt: "The 15th Gera Pune Residential Realty Report — 15 years of research excellence, January 2026, Volume 15, Issue 1. Live now." },
    href: "#get-report",
  },
  foreword: {
    eyebrow: "The Big Picture — Foreword",
    body: "By December 2025, Pune’s residential market remains stable but is at a turning point. Rising prices, growing inventory, and changing buyer behavior mean future growth will depend on the decisions developers and buyers make today.",
    downloadHref: "#get-report",
  },
  trends: [
    {
      title: "Value Migration",
      body: "Homebuyers are shifting to sub-₹75L homes, which now account for 63% of transactions — the highest share in five years.",
      image: "/images/report/trend-value-migration.png",
      imageSize: { width: 160, height: 166, top: 57, left: 60 },
    },
    {
      title: "Price Trajectory",
      body: "City-wide prices rose 6.2% YoY, while luxury housing grew 9.1%, led by Koregaon Park and Baner.",
      image: "/images/report/trend-price-trajectory.png",
      imageSize: { width: 140, height: 171, top: 55, left: 70 },
    },
    {
      title: "Supply Consolidation",
      body: "New launches fell 18% YoY as developers delayed projects, gradually tightening inventory.",
      image: "/images/report/trend-supply-consolidation.png",
      imageSize: { width: 160, height: 191, top: 44, left: 60 },
    },
    {
      title: "Zonal Hotspot",
      body: "The Hinjewadi–Wakad belt contributes 22% of new supply, making it Pune’s largest micro-market, driven by IT demand and metro connectivity.",
      image: "/images/report/trend-zonal-hotspot.png",
      imageSize: { width: 190, height: 149, top: 66, left: 45 },
    },
  ],
  segments: [
    { name: "Luxury Segment", range: "More than ₹9,717 per sq.ft.", tag: "Most Robust Performer" },
    { name: "Premium Plus", range: "₹7,960 to ₹9,717 per sq.ft.", tag: "Most Vulnerable" },
    {
      name: "Premium",
      range: "₹6,582 to ₹7,959 per sq.ft.",
      tag: "New “Sweet Spot”",
      details: {
        stats: [
          { value: "6,732", label: "Units sold" },
          { value: "8,027", label: "New units added" },
          { value: "₹13,969", label: "Per sq. ft." },
          { value: "10.17", unit: "Months", label: "Inventory overhang" },
        ],
        // As in Figma (the sentence reads as if a word such as "shifted" is missing — confirm with Gera).
        summary: "This segment has successfully from “quantity” to “quality”. Total project launches has doubled from 8% to 18% over the last six years, the market is now catering to a narrower but far more affluent buyer base.",
      },
    },
    // COPY PENDING: hover stats/summary for the other four segments (Figma only shows Premium).
    { name: "Value", range: "₹4,270 to ₹6,581 per sq.ft.", tag: "Under Pressure" },
    { name: "Budget", range: "Less than ₹4,270 per sq.ft.", tag: "Stabilising" },
  ],
  audiences: {
    // COPY PENDING: the Figma file has lorem ipsum here.
    intro: "What the 15th edition’s findings mean for you, whether you are buying a home, investing, or planning your next launch.",
    items: [
      {
        id: "homebuyers",
        label: "For Homebuyers",
        // Zero-width space lets the 96px word break as "Home / buyers", as in Figma.
        heading: "For Home​buyers",
        body: "The Premium segment (₹75L–1.5Cr) offers the best value-for-money equation in over three years. Inventory is available, but launching FOMO is returning in select micro-markets.",
        image: "/images/report/audience-homebuyers.png",
        imageAlt: "A couple reviewing home plans with an advisor",
      },
      {
        id: "investors",
        label: "For Investors",
        heading: "For Investors",
        body: "COPY PENDING — investor takeaway from the 15th edition.",
        image: "/images/report/audience-homebuyers.png",
        imageAlt: "",
      },
      {
        id: "developers",
        label: "For Developers",
        heading: "For Developers",
        body: "COPY PENDING — developer takeaway from the 15th edition.",
        image: "/images/report/audience-homebuyers.png",
        imageAlt: "",
      },
    ],
  },
  archives: [
    { title: "The 14th Pune Residential Realty Report", edition: "July 2025 | Volume 14 | Issue 2", image: "/images/report/archive-14-2.png", href: "/realty-reports/14th-edition-issue-2" },
    { title: "The 14th Pune Residential Realty Report", edition: "January 2025 | Volume 14 | Issue 1", image: "/images/report/archive-14-1.png", href: "/realty-reports/14th-edition-issue-1" },
    { title: "The 13th Pune Residential Realty Report", edition: "July 2024 | Volume 13 | Issue 2", image: "/images/report/archive-13-2.png", href: "/realty-reports/13th-edition-issue-2" },
    { title: "The 13th Pune Residential Realty Report", edition: "January 2024 | Volume 13 | Issue 1", image: "/images/report/archive-13-1.png", href: "/realty-reports/13th-edition-issue-1" },
  ],
  insights: [
    { title: "Role of natural light ventilation & green spaces in healthy homes", image: "/images/report/insight-natural-light.png", href: "/media-centre/blogs" },
    { title: "Amenities that elevate luxury living in Kharadi", image: "/images/report/insight-kharadi.png", href: "/media-centre/blogs" },
    { title: "Area offering better luxury homes", image: "/images/report/insight-luxury-areas.png", href: "/media-centre/blogs" },
  ],
};
