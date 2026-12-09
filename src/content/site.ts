export const NAV = [
  { href: "/about", label: "About Us" },
  { href: "/approach", label: "Our Approach" },
  { href: "/investments", label: "Investments" },
  { href: "/leadership", label: "Leadership" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const PILLARS = [
  { title: "Legacy", text: "Generations of experience in professional sports ownership and management." },
  { title: "Growth", text: "A long-term perspective on investment and organizational success." },
  { title: "Partnership", text: "Collaborative relationships built around shared ambitions and expertise." },
  { title: "Vision", text: "A commitment to the evolving international sports landscape." },
];

/** Short versions (homepage) and long versions (investments page) */
export const FOCUS_AREAS = [
  {
    title: "Sports Acquisitions",
    short: "Ownership opportunities within established franchises and emerging sports organizations.",
    long: "We identify ownership opportunities within established professional sports franchises and emerging organizations with compelling long-term potential.",
  },
  {
    title: "Strategic Partnerships",
    short: "Collaborative relationships with ownership groups and industry leaders.",
    long: "We pursue collaborative opportunities with ownership groups, industry leaders and sports businesses that share our vision for organizational growth.",
  },
  {
    title: "Minority Ownership",
    short: "Strategic ownership positions where capital and operational experience can contribute meaningful value.",
    long: "We seek strategic ownership positions where our capital, industry relationships and operational experience can complement existing ownership and leadership.",
  },
  {
    title: "Global Opportunities",
    short: "Investment opportunities across international markets, emerging leagues and the evolving sports economy.",
    long: "We look across international markets, emerging leagues and the evolving global sports economy for opportunities aligned with our investment philosophy.",
  },
];

export const PRINCIPLES = [
  {
    title: "Operational expertise",
    text: "From player development and talent evaluation, to franchise management and organizational strategy, our founders understand the interconnected decisions that shape performance. We seek opportunities where that experience can complement the expertise of existing leadership and support organizational development.",
  },
  {
    title: "Long-term value",
    text: "We approach sports ownership with a long-term perspective, recognizing that sustainable success requires thoughtful investment in people, infrastructure and organizational capabilities. Our focus is on building lasting value rather than pursuing short-term outcomes alone.",
  },
  {
    title: "Shared vision",
    text: "Strong partnerships begin with aligned ambitions. We seek relationships with ownership groups, executives and industry leaders who recognize both the opportunity and the responsibility that come with sports ownership.",
  },
  {
    title: "Culture and community",
    text: "Sports organizations occupy a unique place in the communities they represent. We believe that respecting an organization’s heritage, understanding its supporters and fostering a winning culture are important foundations for its future.",
  },
  {
    title: "Strategic relationships",
    text: "Our acquisition strategy is supported by relationships with CAA Evolution and banking partner EM Securities, complementing our operational experience with financial advisory and capital markets expertise.",
  },
];

export const NEWS_CATEGORIES = ["Firm Announcements", "Investment Updates", "Media Coverage", "Perspectives"] as const;

export const NEWS = [
  {
    category: "Media Coverage" as const,
    source: "ESPN",
    title: "Buss brothers launch new sports acquisition business",
    summary: "ESPN reports on the launch of Buss Sports Capital, the sports acquisition venture founded by Joey and Jesse Buss.",
    cta: "Read on ESPN",
    href: "https://www.espn.com/nba/story/_/id/46369514/sources-buss-brothers-launch-new-sports-acquisition-business",
  },
];

export const INQUIRY_TYPES = ["Investment Opportunity", "Strategic Partnership", "Media Inquiry", "General Inquiry"] as const;
