/**
 * About Us content, from Figma "Gera Developers Digi" > About Us (3956:18365).
 * COPY PENDING: most body copy in the Figma file is lorem ipsum and the four leader bios are
 * the same placeholder paragraph. Kept as designed so the layout matches; Gera to supply final text.
 */
const lorem = "Lorem ipsum dolor sit amet consectetur. ";
const bioPlaceholder = [
  "Civil Engineer with over 50 years of industry experience. Founder President of CREDAI",
  "Instrumental in conceptualising and building CREDAI as a common platform for all real estate developers across India.",
  "Served as the President of Promoters Builders Association of Pune (PBAP)",
  "Served as the VP of Federation of Promoters & Builders Associations of Maharashtra (FPBAM)",
];

export const about = {
  hero: {
    image: "/images/about/hero.png",
    title: ["Five Decades Of", "Outdoing Ourselves."],
    body: "Gera Developments has been a pioneer of real estate in Pune for over five decades",
    rating: { image: "/images/about/rating.png", value: "AA- Positive", label: "Rating from past 3 years" },
  },
  intro: {
    before: "Lorem ipsum dolor sit amet consectetur. Diam pellentesque aliquet bibendum interdum ",
    highlight: "amet pulvinar",
    after: " maecenas porttitor fermentum. Enim justo vitae arcu amet sem non sit duis. In pulvinar fusce arcu porttitor semper. Duis eget vitae ultrices at in maecenas orci.",
  },
  philosophy: {
    eyebrow: "Our Philosophy",
    title: ["Arcu ullamcorper lacus", "sed amet massa diam non."],
    image: "/images/about/philosophy.jpg",
    tabs: [
      { label: "Why", body: "Lorem ipsum dolor sit amet consectetur. Tortor tellus aliquam et vitae at. Enim nunc elementum suspendisse proin mus integer." },
      { label: "Mission", body: "Lorem ipsum dolor sit amet consectetur. Tortor tellus aliquam et vitae at. Enim nunc elementum suspendisse proin mus integer." },
      { label: "Vision", body: "Lorem ipsum dolor sit amet consectetur. Tortor tellus aliquam et vitae at. Enim nunc elementum suspendisse proin mus integer." },
    ],
  },
  values: {
    title: "The Values We Build On",
    items: [
      { title: "Lorem Ipsum Dolo", body: lorem },
      { title: "Dolor Amet", body: lorem },
      { title: "Ipsum Amet", body: lorem },
      { title: "Lorem Ipsum", body: lorem },
    ],
  },
  timeline: {
    eyebrow: "Let's Outdo",
    title: ["Five Decades.", "One Direction Forward."],
    items: [
      { year: "1970", title: "Where It All Began", body: "Gera lays its foundation in Pune with a simple promise, to build better than what came before.", image: "/images/about/tl-1970.jpg" },
      { year: "2014", title: "ChildCentric® Homes Is Born", body: "Gera pioneers homes designed around how children learn, play and grow — a first for Indian real estate.", image: "/images/about/tl-2014.jpg" },
      { year: "2020", title: "Lorem ipsum dolor", body: "Lorem ipsum dolor sit amet consectetur.", image: "/images/about/tl-2020.jpg" },
      { year: "2022", title: "Lorem ipsum dolor", body: "Lorem ipsum dolor sit amet consectetur.", image: "/images/about/tl-1970.jpg" },
      { year: "2024", title: "Lorem ipsum dolor", body: "Lorem ipsum dolor sit amet consectetur.", image: "/images/about/tl-2014.jpg" },
      { year: "2026", title: "Lorem ipsum dolor", body: "Lorem ipsum dolor sit amet consectetur.", image: "/images/about/tl-2020.jpg" },
    ],
  },
  leadership: {
    eyebrow: "Leadership",
    title: ["The People", "Behind Every Promise."],
    intro: "Lorem ipsum dolor sit amet consectetur. Ultricies velit nibh nibh aliquam. Eu eros porta non scelerisque aliquet erat velit nibh nibh aliquam.",
    tabs: ["Executive Board", "Management team", "Leadership team"],
    people: [
      { role: "Chairman", name: "Mr. Kumar Gera", image: "/images/about/leader-kumar.jpg", bio: bioPlaceholder },
      { role: "Managing Director", name: "Mr. Rohit Gera", image: "/images/about/leader-rohit.jpg", bio: bioPlaceholder },
      { role: "Executive Director", name: "Mrs. Diya Gera Mehta", image: "/images/about/leader-diya.jpg", bio: bioPlaceholder },
      { role: "Executive Director", name: "Mr. Nikhil Gera", image: "/images/about/leader-nikhil.jpg", bio: bioPlaceholder },
    ],
  },
  csr: {
    eyebrow: "CSR Initiatives",
    title: "Lorem ipsum sit amet Nam",
    image: "/images/about/csr-bg.jpg",
    items: [
      { title: "Sit amet consectetur.", body: "A viverra est vitae condimentum risus ipsum dolor sit amet consectetur." },
      { title: "Lor sit amet consectetur.", body: "Lorem ipsum dolor sit amet consectetur. Vel neque integer a viverra est vitae." },
      { title: "Lorem ipsum dolor sit", body: "Senectus enim quis cursus nec amet non vitae lacus convallis." },
    ],
  },
  awards: {
    title: "Awards & Accolades",
    items: [
      { n: "01", trophy: { src: "/images/about/trophy-1.png", left: 280, top: -77, w: 148, h: 331 }, title: "Themed Project of the Year", source: "15th Realty+ Conclave and Excellence Awards 2024, Pune" },
      { n: "02", trophy: { src: "/images/about/trophy-2.png", left: 241, top: -56, w: 230, h: 288 }, title: "Commercial Project - Office Building", source: "Economic Times Real Estate Awards’ 2024" },
      { n: "03", trophy: { src: "/images/about/trophy-3.png", left: 283, top: -76, w: 145, h: 328 }, title: "Gera World App - Innovation of the year", source: "Realty+ Prop Tech Awards, 2020" },
      { n: "04", trophy: { src: "/images/about/trophy-4.png", left: 302, top: -63, w: 123, h: 301 }, title: "ET Now Luxury Project of the Year", source: "15th Realty+ Conclave and Excellence Awards 2024, Pune" },
    ],
  },
  life: {
    image: "/images/about/life-bg.jpg",
    badge: "/images/about/life-badge.png",
    eyebrow: "Life at GERA",
    title: ["Consectetur. Id", "orci porta tristique"],
    card: { title: "Suspendisse arcu proin", body: "Quis eget urna diam consequat et proin condimentum porttitor purus. Suspendisse arcu proin. Quis eget urna diam consequat et proin condimentum.", cta: "Join GERA", href: "/careers" },
  },
  media: {
    eyebrow: "Media",
    title: "Dolor sit amet consectetur.",
    tabs: ["Press Release", "Publication", "Media Kit", "Leadership Thoughts"],
    items: [
      { title: "Comparing Real Estate Growth Across Key Suburbs Of Pune", image: "/images/about/media-1.jpg", href: "/blogs" },
      { title: "Top Pune Localities For Homebuyers & Investors", image: "/images/about/media-2.jpg", href: "/blogs" },
      { title: "How Childcentric Homes By Gera Developments Help Parents Balance Career And Parenting", image: "/images/about/media-3.jpg", href: "/blogs" },
    ],
    cta: { label: "View all Blogs", href: "/blogs" },
  },
};
