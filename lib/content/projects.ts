/**
 * Project listing and detail content, as shown in the 04/11/26 Figma mockups
 * ("Gera Project Listing Page" 2746:13649, "Gera Project Detail Page" 2716:9546).
 * Static until the CMS Project post type is wired in.
 *
 * COPY PENDING: the Figma file repeats one price/configuration ("₹ 4.10 Cr*", "4 BHK Sky Villas")
 * on every card, uses lorem ipsum in several headings, and shows a placeholder RERA number.
 * These are kept as in Figma so the layout matches, and must be replaced with Gera's data.
 */

export type ProjectSegment = "childcentric" | "wellnesscentric" | "international";

export type ProjectSummary = {
  slug: string;
  name: string;
  location: string;
  city: string;
  type: "Residential" | "Commercial";
  status: string;
  price: string;
  config: string;
  image: string;
  /** Segment tab on the listing page. ChildCentric® tags need confirming with Gera. */
  segments: ProjectSegment[];
};

export const listingPage = {
  title: "Sed proin tortor porta tellus urna id.", // COPY PENDING (Figma lorem)
  listTitle: "Lorem ipsum set duet.", // COPY PENDING (Figma lorem)
  featured: {
    label: "FEATURED PROJECT",
    image: "/images/listing/featured.jpg",
    name: "THE CROWN AT GERA'S ISLE ROYALE",
    place: "Bavadhan, Pune • Established Neighbourhood",
    blurb: "Luxury 3 & 4 BHK residences for elevated living.",
    cta: "View Project",
    slug: "the-crown-at-geras-isle-royale",
  },
  intro:
    "Lorem ipsum dolor sit amet consectetur. Sit egestas faucibus fusce ut. Cras lorem tincidunt enim magna nunc viverra urna turpis. Odio mus cursus cursus adipiscing eget. Semper accumsan sit velit amet risus tincidunt neque.", // COPY PENDING
  tabs: [
    { label: "All", value: "" },
    { label: "ChildCentric® Homes", value: "childcentric" },
    { label: "WellnessCentric Homes™", value: "wellnesscentric" },
    { label: "International", value: "international" },
  ],
  perPage: 9,
};

export const finder = {
  title: "Find the Gera property that fits your life.",
  filters: [
    { name: "city", label: "City", options: ["Pune", "Goa", "San Francisco"] },
    { name: "type", label: "Property Type", options: ["Residential", "Commercial"] },
    { name: "config", label: "Configuration", options: ["2 BHK", "3 BHK", "4 BHK"] },
    { name: "possession", label: "Possession", options: ["Ready for Possession", "Under Construction", "New Launch"] },
  ],
};

const card = { type: "Residential" as const, status: "Under Construction", price: "₹ 4.10 Cr*", config: "4 BHK Sky Villas" };

export const projects: ProjectSummary[] = [
  { ...card, slug: "greensville-skyvillas-residences", status: "Under Construction", name: "GREENSVILLE SKYVILLAS RESIDENCES", location: "Kharadi, Pune", city: "Pune", image: "/images/projects/card-greensville.png", segments: [] },
  { ...card, slug: "geras-avive-towers", status: "Ready for Possession", name: "GERA’S AVIVE TOWERS", location: "East Kharadi, Pune", city: "Pune", image: "/images/projects/card-avive-towers.png", segments: [] },
  { ...card, slug: "the-crown-at-geras-isle-royale", status: "Under Construction", name: "THE CROWN AT GERA’S ISLE ROYALE", location: "Kharadi, Pune", city: "Pune", image: "/images/projects/card-isle-royale.png", segments: [] },
  { ...card, slug: "geras-island-of-joy", status: "Ready for Possession", name: "GERA’S ISLAND OF JOY", location: "East Kharadi, Pune", city: "Pune", image: "/images/projects/card-island-of-joy.png", segments: ["childcentric"] },
  { ...card, slug: "geras-joy-on-the-treetops", status: "Ready for Possession", name: "GERA’S JOY ON THE TREETOPS", location: "Hinjewadi, Pune", city: "Pune", image: "/images/projects/card-joy-on-the-treetops.png", segments: ["childcentric"] },
  { ...card, slug: "geras-planet-of-joy", status: "Under Construction", name: "GERA’S PLANET OF JOY", location: "Upper Kharadi, Pune", city: "Pune", image: "/images/projects/card-planet-of-joy.png", segments: ["childcentric"] },
  { ...card, slug: "woodhaven", status: "Under Construction", name: "WOODHAVEN", location: "California, San Francisco", city: "San Francisco", image: "/images/projects/card-woodhaven.png", segments: ["international"] },
  { ...card, slug: "1288-howard", status: "Ready for Possession", name: "1288 HOWARD", location: "California, San Francisco", city: "San Francisco", image: "/images/projects/card-1288-howard.png", segments: ["international"] },
];

export type Stat = { value: string; label: string };
export type Academy = { name: string; mentorLead?: string; mentor?: string; body?: string; image?: string };
export type Amenity = { label: string; icon: string; sup?: string };
export type Advantage = { title: string; body: string };
export type PaymentRow = { milestone: string; cumulative: number; amount: string };
export type PaymentPlan = { name: string; rows?: PaymentRow[] };

export type ProjectDetail = {
  slug: string;
  name: [string, string];
  location: string;
  gallery: string[];
  overview: { status: string; title: [string, string]; body: string; brochureUrl: string; stats: Stat[] };
  highlights: { title: string; image: string; points: string[] };
  academies: { eyebrow: string; title: string; intro: string; items: Academy[]; active: number };
  plans: { eyebrow: string; title: string; tabs: { label: string; image?: string }[]; units: string[]; documentsUrl: string };
  amenities: { title: string; body: string; images: string[]; groups: { title: string; items: Amenity[] }[] };
  advantages: { eyebrow: string; title: [string, string]; image: string; items: Advantage[] };
  connectivity: { eyebrow: string; title: string; map: string; categories: { label: string; icon: string }[] };
  progress: { title: [string, string]; months: string[]; towers: string[]; poster: string; caption: string; duration: string; videoUrl: string };
  payment: {
    eyebrow: string;
    title: [string, string];
    plans: PaymentPlan[];
    units: string[];
    card: { title: [string, string]; body: string; points: string[]; configurations: string; possession: string };
    disclaimer: string;
  };
};

const lorem = "Lorem ipsum dolor sit amet consectetur. ";

export const projectDetails: Record<string, ProjectDetail> = {
  "the-crown-at-geras-isle-royale": {
    slug: "the-crown-at-geras-isle-royale",
    name: ["THE CROWN AT", "GERA'S ISLE ROYALE"],
    location: "Kharadi, Pune",
    gallery: [
      "/images/projects/isle-royale-hero.png",
      "/images/projects/isle-royale-thumb-1.png",
      "/images/projects/isle-royale-thumb-2.png",
      "/images/projects/isle-royale-thumb-3.png",
      "/images/projects/isle-royale-thumb-4.png",
      "/images/projects/isle-royale-thumb-5.png",
    ],
    overview: {
      status: "UNDER CONSTRUCTION",
      title: ["Where Comfort Meets", "Contemporary Living"],
      body: "Experience premium urban living in the heart of Pune with thoughtfully designed 3 BHK residences that blend comfort, convenience, and modern lifestyle amenities.",
      brochureUrl: "", // Brochure PDF from the CMS; empty opens the enquiry form.
      stats: [
        { value: "3, 3.5  &  4.5 BHK", label: "Premium Residences" },
        { value: "1,250 – 1,850 Sq. Ft.", label: "Carpet Area" },
        { value: "1.36 to 3.01 Cr", label: "Price Range" },
        { value: "P521000XXXXXX", label: "RERA Number" }, // COPY PENDING: placeholder in Figma
        { value: "December  2028", label: "Possession" },
      ],
    },
    highlights: {
      title: "A Thoughtfully Crafted Community Designed To Deliver Comfort, Convenience, And Long-Term Value.",
      image: "/images/projects/isle-royale-aerial.png",
      points: [
        "Located in a well-connected neighbourhood with easy access to work, education, healthcare, and everyday essentials.",
        "Spacious 3 & 4 BHK homes designed to maximise natural light, comfort, and functionality.",
        "Premium amenities and green open spaces created for wellness, recreation, and community living.",
      ],
    },
    academies: {
      eyebrow: "ChildCentric Academies", // Figma spells it "Acadamies"
      title: "Lorem ipsum dolor sit amet consectetur.", // COPY PENDING
      intro:
        "Lorem ipsum dolor sit amet consectetur. Sit egestas faucibus fusce ut. Cras lorem tincidunt enim magna nunc viverra urna turpis. Odio mus cursus cursus adipiscing eget. Semper accumsan sit velit amet risus tincidunt neque.", // COPY PENDING
      active: 2,
      items: [
        { name: "Cricket Academy" },
        { name: "Tennis Academy" },
        {
          name: "Music Academy",
          mentorLead: "Music Academy by",
          mentor: "Shankar Mahadevan",
          body: "Lorem ipsum dolor sit amet consectetur. Mus nisi vitae et montes sit. Augue vel enim condimentum ultrices scelerisque aliquam. Enim mi felis eget curabitur sit eget eros egestas. Amet adipiscing malesuada in pulvinar. Viverra senectus turpis nunc sollicitudin", // COPY PENDING
          image: "/images/projects/academy-music.png",
        },
        { name: "Football Academy" },
        { name: "Gymnastics Academy" },
        { name: "Swimming Academy" },
        { name: "Badminton Academy" },
      ],
    },
    plans: {
      eyebrow: "Insights that guide every property investment decision",
      title: "Explore Thoughtfully Planned Residences Designed For Modern Family Living",
      tabs: [{ label: "Master Plan" }, { label: "Floor Plan" }, { label: "Unit Plan", image: "/images/projects/isle-royale-unit-plan.png" }],
      units: ["2 BHK", "3 BHK", "4 BHK"],
      documentsUrl: "",
    },
    amenities: {
      title: "Thoughtfully Designed Spaces That Elevate Everyday Living And Wellbeing",
      body: "More than amenities, these are thoughtfully designed spaces for wellness, recreation, connection enhancing the way you live every day. From swimming pools and fitness facilities to sports courts, co-working spaces, and family zones, every amenity supports a balanced and vibrant lifestyle.",
      // First = shown slide (padel court); the last one peeks in on the left (play area), as in Figma.
      images: ["/images/projects/amenity-4.png", "/images/projects/amenity-1.png", "/images/projects/amenity-2.png", "/images/projects/amenity-3.png"],
      groups: [
        {
          title: "ChildCentric Amenities",
          items: [
            { label: "Indoor Swimming Pool", icon: "waves-ladder" },
            { label: "Outdoor Swimming Pool", icon: "waves-ladder" },
            { label: "Kids Swimming Pool", icon: "waves-ladder" },
            { label: "Padel Court", icon: "road" },
          ],
        },
        {
          title: "Other Amenities",
          items: [
            { label: "Garden", icon: "tree-pine" },
            { label: "Kids Club", icon: "towel-rack" },
            { label: "Gym", icon: "dumbbell" },
            { label: "SPA - 130 m", sup: "2", icon: "bubbles" },
            { label: "Storage Room", icon: "warehouse" },
            { label: "Co-work Space", icon: "lamp" },
            { label: "Parking", icon: "square-parking" },
            { label: "Concierge Service", icon: "concierge-bell" },
          ],
        },
      ],
    },
    advantages: {
      eyebrow: "Advantages That Stay With You For Life",
      title: ["Fermentum aliquet pretium id", "nullam pharetra."], // COPY PENDING
      image: "/images/projects/isle-royale-hero.png",
      items: [
        { title: "Long-Term Asset Value", body: lorem + "Duis porta pellentesque ut natoque accumsan elit amet et sodales." },
        { title: "Healthier Everyday Living", body: lorem + "Nulla ultrices nulla viverra est ac in vestibulum tempor non." },
        { title: "Lower Lifetime Upkeep", body: lorem + "Mi rhoncus volutpat felis ipsum augue." },
        { title: "A Safe, Child-Friendly Community", body: lorem + "Quis aliquam commodo diam nec adipiscing mattis faucibus ipsum." },
        { title: "Assured Gera Quality", body: lorem + "Consectetur vestibulum posuere malesuada sed nisl at." },
        { title: "Care Beyond Possession", body: lorem + "Diam aliquam bibendum elit cursus velit mi elementum diam imperdiet." },
      ],
    },
    connectivity: {
      eyebrow: "Everything You Need Within Easy Reach",
      title: "Thoughtfully Designed For Everyday Living",
      map: "/images/projects/isle-royale-map.png",
      categories: [
        { label: "Education", icon: "book-a" },
        { label: "Healthcare", icon: "cross" },
        { label: "Shopping & Retail", icon: "shopping-cart" },
        { label: "Dining", icon: "hand-platter" },
        { label: "Entertainment", icon: "drama" },
        { label: "Business Hubs", icon: "briefcase-business" },
      ],
    },
    progress: {
      title: ["Watch Your Future Home", "Take Shape"],
      months: ["October 2026", "September 2026", "August 2026", "July 2026"],
      towers: ["Tower A", "Tower B"],
      poster: "/images/projects/isle-royale-aerial.png",
      caption: "Superstructure work progressing on the upper floors",
      duration: "02:45",
      videoUrl: "", // Construction update video per tower/month, from the CMS.
    },
    payment: {
      eyebrow: "Flexible Plans For Every Homebuyer",
      title: ["Transparent Payment Plans", "Designed Around You"],
      units: ["3 BHK", "3.5 BHK", "4.5 BHK"],
      plans: [
        {
          name: "Construction Linked Plan",
          rows: [
            { milestone: "On Booking", cumulative: 10, amount: "10%" },
            { milestone: "Within 30 Days Of Agreement", cumulative: 20, amount: "10%" },
            { milestone: "On Completion Of Plinth", cumulative: 35, amount: "15%" },
            { milestone: "On Completion Of 5th Slab", cumulative: 50, amount: "15%" },
            { milestone: "On Completion Of 10th Slab", cumulative: 65, amount: "15%" },
            { milestone: "On Completion Of Top Slab", cumulative: 80, amount: "15%" },
            { milestone: "On Completion Of Brickwork & Flooring", cumulative: 90, amount: "10%" },
            { milestone: "On Possession", cumulative: 100, amount: "10%" },
          ],
        },
        { name: "Flexi Payment Plan" }, // schedule pending from Gera
        { name: "30:70 Plan" }, // schedule pending from Gera
      ],
      card: {
        title: ["Pay As Your Home", "Takes Shape"],
        body: "Payments are linked to verified construction milestones, so every instalment reflects real progress on site.",
        points: ["No hidden charges", "Home loans from leading banks", "Updates with every demand letter"],
        configurations: "3, 3.5 & 4.5 BHK",
        possession: "December 2028",
      },
      disclaimer:
        "*Payment schedule shown is indicative and subject to the terms of the Agreement for Sale. GST, stamp duty, registration and other statutory charges are payable extra as applicable.",
    },
  },
};

/** "Explore More Exceptional Properties" on the detail page (Figma shows these three). */
export const moreProjects = {
  title: "Explore More Exceptional Properties",
  intro: listingPage.intro, // COPY PENDING (Figma lorem)
  slugs: ["geras-joy-on-the-treetops", "greensville-skyvillas-residences", "geras-island-of-joy"],
};
