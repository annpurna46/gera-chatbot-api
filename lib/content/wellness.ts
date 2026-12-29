/**
 * WellnessCentric Homes page content, from Figma "Gera Developers Digi" > WellnessCentric Homes V2 (4064:34926).
 * COPY PENDING: the three pillar bodies, the Nudge/Support/Sustain lines (cut off mid-sentence in Figma)
 * and the "Dolor Amet" tags are placeholders in the design file and are kept as designed.
 */
export const wellness = {
  hero: {
    image: "/images/wellness/hero.png",
    title: ["The Future Of", "Living, Redefined."],
    body: "Gera Developments has been a pioneer of real estate in Pune for over five decades",
    tile: { image: "/images/wellness/tile.jpg", name: "Avive Towers", cta: "Know More", href: "/projects?segment=wellnesscentric" },
  },
  philosophy: {
    eyebrow: "Our Philosophy",
    title: "Designed To Restore Balance",
    items: [
      { n: "01", tag: "Dolor Amet", title: "Mind", body: "Lorem ipsum dolor sit amet consectetur. Nunc viverra accumsan in convallis. Eu urna elementum" },
      { n: "02", tag: "Dolor Amet", title: "Body", body: "Lorem ipsum dolor sit amet consectetur. Nunc viverra accumsan in convallis. Eu urna elementum" },
      { n: "03", tag: "Dolor Amet", title: "Spirit", body: "Lorem ipsum dolor sit amet consectetur. Nunc viverra accumsan in convallis. Eu urna elementum" },
    ],
  },
  experts: {
    eyebrow: "Wellness Experts",
    title: "Sit Amet Consectetur Duet.",
    people: [
      {
        lead: "Nutrition by",
        name: "Nicole Kedia",
        image: "/images/wellness/expert.jpg",
        body: "A certified nutritionist with extensive experience in functional and personalised nutrition, Nicole offers structured guidance on a healthy diet tailored to your lifestyle and health goals. Focused on sustainable habits, improving energy, immunity and metabolic balance.",
        thumbs: ["/images/wellness/thumb-1.jpg", "/images/wellness/thumb-2.jpg", "/images/wellness/thumb-3.jpg"],
      },
    ],
  },
  framework: {
    eyebrow: "NSS Framework",
    title: "Homes Built For Holistic Wellness.",
    items: [
      { title: "Nudge", body: "Homes designed to inspire healthier choices through" },
      { title: "Support", body: "Expert-led programs and community experiences that" },
      { title: "Sustain", body: "Flexible plans that help you continue wellness amenities" },
    ],
  },
  integration: {
    eyebrow: "Wellness Integration",
    title: "Arcu Ullamcorpe Sed Diam Non.",
    image: "/images/wellness/integration.jpg",
    tabs: ["Design", "Amenities"],
    amenities: ["Fitness zones", "Meditation gardens", "Wellness café", "Aqua aerobics", "Relaxation zones", "Health Food Cafe"],
    note: "We have ensured that wellness doesn’t end at your doorstep; it flows through the communal spaces.",
  },
  sleep: {
    eyebrow: "Introducing Sleep Suites",
    title: "Designed For Deeper, Quieter Sleep.",
    image: "/images/wellness/master-bedroom.jpg",
    caption: { title: "THE MASTER BEDROOM", sub: "Sound · Light · Temperature" },
    groups: [
      { title: "Acoustic Comfort", items: ["DGU glass windows", "Low-noise WC*", "Soft-close bedroom & bathroom doors"] },
      { title: "Lighting", items: ["Circadian lighting", "Sensor-based foot lights in bedroom & bath", "Provision for bedside reading lights", "Motorised blinds for the bedroom window"] },
      { title: "Temperature", items: ["AC provision"] },
    ],
  },
  featured: {
    eyebrow: "Featured Wellness Project",
    title: "Gera's Avive Towers, East Kharadi",
    intro: "A landmark residential experience in Pune's fastest-growing suburb",
    image: "/images/listing/featured.jpg",
    name: "THE CROWN AT GERA'S ISLE ROYALE",
    place: "Bavadhan, Pune • Established Neighbourhood",
    blurb: "Luxury 3 & 4 BHK residences for elevated living.",
    cta: { label: "View Project", href: "/projects/the-crown-at-geras-isle-royale" },
  },
  advantage: {
    eyebrow: "The GERA Advantage",
    title: ["When Life Takes A", "Turn, We Have You Covered"],
    image: "/images/wellness/advantage.jpg",
    items: ["EMI Shield", "Home Equity Power", "Extended Home Protection", "Medical Emergency Support"],
    cta: { label: "Explore More", href: "/gera-advantage" },
  },
};
