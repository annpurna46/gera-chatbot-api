/**
 * Site-wide links. Phone and WhatsApp numbers come from env so they can be
 * filled in per environment; until then the icons fall back to the contact page.
 */
const phone = process.env.NEXT_PUBLIC_GERA_PHONE?.replace(/[^\d+]/g, "") ?? "";
const whatsapp = process.env.NEXT_PUBLIC_GERA_WHATSAPP?.replace(/\D/g, "") ?? "";

export const site = {
  name: "Gera Developments",
  address: "Gera Developments Private Limited 200, Gera Plaza, Boat Club Road, Pune - 411 001, India.",
  callHref: phone ? `tel:${phone}` : "/contact-us",
  whatsappHref: whatsapp ? `https://wa.me/${whatsapp}` : "/contact-us",
  emailHref: process.env.NEXT_PUBLIC_GERA_EMAIL ? `mailto:${process.env.NEXT_PUBLIC_GERA_EMAIL}` : "/contact-us",
};

export type NavLink = { label: string; href: string; children?: NavLink[] };

/** Main menu, in the order shown in the Figma nav overlay. */
export const mainNav: NavLink[] = [
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "Residential", href: "/projects/residential" },
      { label: "Commercial", href: "/projects/commercial" },
    ],
  },
  { label: "WellnessCentric™ Homes", href: "/wellnesscentric-homes" },
  { label: "ChildCentric® Homes", href: "/childcentric-homes" },
  { label: "About", href: "/about-us" },
  { label: "Club Outdo", href: "/club-outdo" },
  { label: "Gera’s Customer First Approach", href: "/customer-first-approach" },
  { label: "Gera’s Home Equity Power", href: "/home-equity-power" },
  {
    label: "Media Centre",
    href: "/media-centre",
    children: [
      { label: "Podcasts", href: "/media-centre/podcasts" },
      { label: "Press & Events", href: "/media-centre/press-and-events" },
      { label: "Press Releases", href: "/media-centre/press-releases" },
      { label: "Blogs", href: "/media-centre/blogs" },
      { label: "Realty Reports", href: "/realty-reports" },
    ],
  },
  { label: "Careers", href: "/careers" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact-us" },
];

export const footerNav = {
  useful: [
    { label: "About Us", href: "/about-us" },
    { label: "Our Projects", href: "/projects" },
    { label: "WellnessCentric™ Homes", href: "/wellnesscentric-homes" },
    { label: "ChildCentric® Homes", href: "/childcentric-homes" },
    { label: "Club Outdo", href: "/club-outdo" },
    { label: "Ideas & Insights", href: "/media-centre" },
    { label: "Pune Realty Reports", href: "/realty-reports" },
    { label: "Careers", href: "/careers" },
    { label: "FAQs", href: "/faqs" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Sitemap", href: "/sitemap" },
    { label: "Whistleblower", href: "/whistleblower" },
  ],
  // Profile URLs live in CMS Site Settings > Social links; empty href renders as plain text until wired.
  socials: [
    { label: "WhatsApp", href: site.whatsappHref },
    { label: "Facebook", href: "" },
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "Twitter", href: "" },
    { label: "YouTube", href: "" },
  ],
} satisfies Record<string, NavLink[]>;
