/**
 * Homepage content, as shown in Figma "Gera Homepage V2" (node 2789:15822, 04/11/26 mockups).
 * Static for now; the CMS Homepage fields (hero, celebrity, projects_preview,
 * awards, faqs) replace this once content is entered.
 * Items marked COPY PENDING are placeholders the Figma file does not supply.
 */

export type HomeProject = { name: string; location: string; summary: string; image: string; href: string };
export type HomeInsight = {
  title: string;
  image: string;
  href: string;
  mark?: boolean;
  /** CSS object-position matching the Figma crop */
  position?: string;
  /** Tab it belongs to ("Press Release", "Publication", ...) and year, once the CMS supplies them. */
  category?: string;
  year?: string;
};
export type TrustSlide = { title: string; body: string; wide: string; inset: string };
export type Award = { title: string; source: string };
export type Faq = { question: string; answer: string };

export const home = {
  hero: {
    title: "Let's Outdo.",
    poster: "/images/home/hero-poster.png",
    // Figma shows a 01–04 pager; add the other three hero images here and the pager appears.
    slides: ["/images/home/hero-poster.png"],
    // Brand film URL (MP4 on the CDN or YouTube). Empty = the button opens a "coming soon" note.
    brandFilmUrl: "",
    prompts: [
      "Ask Gera anything...",
      "Show me 3 BHK homes in Pune",
      "Which projects are ready to move in?",
      "Tell me about Gera's 7-year warranty",
      "Find commercial spaces in Kharadi",
    ],
  },
  stats: [
    { value: "50+", label: "Years of Excellence" },
    { value: "10 K+", label: "Happy Families" },
    { value: "7 Yr", label: "Warranty, 1st time in India" },
    { value: "25+", label: "Communities Developed" },
  ],
  intro: {
    eyebrow: "Five decades of building trust and innovation",
    title: "Gera has shaped modern living through customer-first thinking, pioneering innovations, and thoughtfully designed communities built to last.",
    gallery: ["/images/home/gallery-1.png", "/images/home/gallery-2.png", "/images/home/gallery-3.png"],
    projectsDelivered: "65+",
  },
  celebrities: {
    eyebrow: "Transforming everyday living through learning, growth, and excellence.",
    title: ["Built with people who know", "what excellence takes."],
    image: "/images/home/celebrities.png",
    names: ["Shiamak Davar", "Mahesh Bhupathi", "Bhaichung Bhutia", "Nisha Millet", "Michael Phelps", "Dale Carnegie", "Rayo Racing"],
  },
  projects: {
    title: "Spaces Designed For Life Well Lived",
    intro: "A collection of thoughtfully crafted residences where architecture, wellness, and community come together to create lasting value. Designed to enrich everyday living through experiences that support growth, connection, and well-being.",
    items: [
      {
        name: "THE CROWN AT GERA'S ISLE ROYALE",
        location: "Bavadhan, Pune • Established Neighbourhood",
        summary: "Luxury 3 & 4 BHK residences for elevated living.",
        image: "/images/projects/isle-royale-hero.png",
        href: "/projects/the-crown-at-geras-isle-royale",
      },
      {
        name: "GREENSVILLE SKYVILLAS RESIDENCES",
        location: "Kharadi, Pune • Connected Urban Living",
        summary: "Luxury 3 & 4 BHK residences for contemporary living.",
        image: "/images/projects/greensville-hero.png",
        href: "/projects/greensville-skyvillas-residences",
      },
    ] satisfies HomeProject[],
    finder: {
      title: "Find the Gera property that fits your life.",
      filters: [
        { name: "city", label: "City", options: ["Pune", "Goa"] },
        { name: "type", label: "Property Type", options: ["Residential", "Commercial"] },
        { name: "config", label: "Configuration", options: ["2 BHK", "3 BHK", "4 BHK"] },
        { name: "possession", label: "Possession", options: ["Ready for Possession", "Under Construction", "New Launch"] },
      ],
    },
  },
  insights: {
    eyebrow: "Insights that guide every property investment decision",
    title: "Real Estate Intelligence",
    tabs: ["Press Release", "Publication", "Media Kit", "Leadership Thoughts"],
    years: ["2026", "2025", "2024"],
    items: [
      { title: "Homes Designed For Growth", image: "/images/home/insight-growth.png", href: "/media-centre/press-and-events", position: "0% 50%" },
      { title: "Pune Residential Realty Report", image: "/images/home/insight-report.png", href: "/realty-reports", mark: true, position: "20% 50%" },
      { title: "A Father-Daughter Podcast", image: "/images/home/insight-podcast.png", href: "/media-centre/podcasts", position: "74% 50%" },
    ] satisfies HomeInsight[],
  },
  gera: {
    eyebrow: "The GERA Way",
    title: ["A Better Way to", "Own a Home"] as [string, string],
    cta: { label: "View all Advantages", href: "/customer-first-approach" },
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "10,000+ Families. Thousands of Stories.",
    // COPY PENDING: Figma has one lorem-ipsum story and a "1 - 04" counter; real stories and video links come from Gera.
    items: Array.from({ length: 4 }, () => ({
      quote: "Lorem ipsum dolor sit amet consectetur. Ultrices massa sit pharetra nulla eu morbi nunc ornare. Sit semper sit vulputate elementum neque semper ac mi. Eget id pulvinar est varius fermentum enim dolor ac vel. Ultrices cras sodales diam id ultrices commodo.",
      name: "Rohan Mehta",
      role: "Homeowner, Pune",
      portrait: "/images/home/v2/testimonial-portrait.png",
      video: "/images/home/v2/testimonial-video.png",
      videoUrl: "",
    })),
  },
  trust: [
    {
      title: "India’s First 7 Year Warranty",
      body: "Your home stays covered long after you move in. Annual Home Health Checks for seven years from Occupancy Certificate, with a report after every inspection.",
      wide: "/images/home/trust-1-wide.png",
      inset: "/images/home/trust-1-inset.png",
    },
    {
      title: "India’s First ChildCentric® Homes",
      body: "COPY PENDING — the Figma file has lorem ipsum for this slide.",
      wide: "/images/home/trust-2-wide.png",
      inset: "/images/home/trust-2-inset.png",
    },
    {
      title: "Gera’s Home Equity Power",
      body: "COPY PENDING — the Figma file has lorem ipsum for this slide.",
      wide: "/images/home/trust-3-wide.png",
      inset: "/images/home/trust-3-inset.png",
    },
  ] satisfies TrustSlide[],
  awards: [
    { title: "Themed Project of the Year", source: "15th Realty+ Conclave and Excellence Awards 2024, Pune" },
    { title: "Commercial Project - Office Building", source: "Economic Times Real Estate Awards 2024" },
    { title: "Gera World App - Innovation of the Year", source: "Realty+ PropTech Awards, 2020" },
    { title: "ET Now Luxury Project of the Year", source: "15th Realty+ Conclave and Excellence Awards 2024, Pune" },
  ] satisfies Award[],
  cta: { title: ["Take the First Step Towards", "Your New Home"], image: "/images/home/cta-home.png", href: "/contact-us" },
  faqs: {
    title: "Questions buyers usually ask first.",
    items: [
      {
        question: "Which Gera projects are currently available in Pune?",
        answer: "Gera is known for its customer-first innovations, ChildCentric® Homes, WellnessCentric™ Homes, and a commitment to continuously raising industry standards. Backed by over 50 years of experience, Gera focuses on creating meaningful living experiences that go beyond just building homes.",
      },
      {
        question: "What is Gera's 7-year warranty?",
        answer: "Your home stays covered long after you move in: Annual Home Health Checks for seven years from the Occupancy Certificate, with a report after every inspection.",
      },
      { question: "What are ChildCentric Homes?", answer: "COPY PENDING." },
      { question: "Which projects have 3 BHK homes?", answer: "COPY PENDING." },
      { question: "Does Gera offer commercial spaces?", answer: "COPY PENDING." },
      { question: "How do I schedule a site visit?", answer: "COPY PENDING." },
    ] satisfies Faq[],
  },
};
