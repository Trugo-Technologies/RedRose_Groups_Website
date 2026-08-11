import { assets, businessVerticals, timeline } from "@/lib/data";

export const aboutPageHero = {
  title: "About Us",
  subtitle:
    "From a modest tobacco unit in 1980 to one of South India’s diversified business groups.",
  image: assets.hq,
} as const;

export const aboutOverview = {
  eyebrow: "Company Overview",
  title: "About Red Rose Group",
  sections: [
    {
      heading: "Our Beginning",
      body: "The group was established as Red Rose Tobacco — the parent company — as a small tobacco manufacturing and sales unit in the year 1980 in Hyderabad, the then Andhra Pradesh and present Telangana State.",
    },
    {
      heading: "A Modest Start",
      body: "The company has a very modest start history. The Chairman, with his high business acumen and inclusive entrepreneurship, developed the company into Red Rose Group Of Companies over the period of 34 years.",
    },
    {
      heading: "Diversified Growth",
      body: "Over the duration of three decades, the Red Rose Group Of Companies have ventured into different domains. Today we have leading companies across FMCG, Pan Masala, Real Estate, Hospitality, LED & Electrical, and Healthcare — with an experienced team in each company aiming for continued success.",
    },
    {
      heading: "Our Purpose",
      body: "Our primary goal is to offer high-quality services to the people without any hassle. Through innovation, quality, and customer trust, Red Rose Group continues to expand while maintaining strong ethical values and a commitment to excellence.",
    },
  ],
  collage: [
    {
      src: assets.chairman,
      alt: "Syed Hameed Uddin, Chairman of Red Rose Group",
      label: "Chairman",
    },
    {
      src: assets.factory,
      alt: "Red Rose manufacturing facility",
      label: "Manufacturing",
    },
    {
      src: assets.realEstate,
      alt: "Red Rose real estate development",
      label: "Real Estate",
    },
    {
      src: assets.hospitality,
      alt: "Red Rose hospitality venue",
      label: "Hospitality",
    },
    {
      src: assets.aboutBg,
      alt: "Company milestone and legacy",
      label: "Milestone",
    },
  ],
} as const;

export const aboutGrowthStory = {
  eyebrow: "Our Growth Story",
  title: "From Red Rose Tobacco to Red Rose Group",
  lead: "What began as a single manufacturing and sales unit has become a multi-industry organisation built on entrepreneurship, quality, and trust.",
  paragraphs: [
    "In 1980, Red Rose Tobacco started as a small tobacco manufacturing and sales unit in Hyderabad. With disciplined leadership and inclusive entrepreneurship, that modest beginning evolved into the Red Rose Group Of Companies.",
    "Over more than three decades, the Group expanded into new domains — establishing companies, building teams, and earning market trust across South India. Each division was developed with the same principle: deliver quality that customers can rely on, without compromise.",
    "Today, Red Rose Group stands as a diversified corporate family spanning consumer products, real estate, hospitality, lighting, healthcare, and community development — still guided by the values that shaped its earliest years.",
  ],
} as const;

const expansionHrefs: Record<string, string> = {
  "pan-masala": "/companies#rr-pan-masala",
  fmcg: "/companies#rr-fmcg",
  "real-estate": "/companies#rr-real-estate",
  hospitality: "/companies#rr-hospitality",
  led: "/companies#rr-led",
  healthcare: "/companies#rr-healthcare",
  "charitable-trust": "/companies#rr-trust",
};

export const aboutExpansion = businessVerticals.map((item) => ({
  id: item.id,
  name: item.name,
  description: item.description,
  image: item.image,
  href: expansionHrefs[item.id] ?? "/companies",
}));

export const aboutTimeline = timeline;

export const aboutMissionVision = {
  mission:
    "Passionately work towards meeting and exceeding our customers’ expectations through entrepreneurial development, thereby contributing to a prosperous society.",
  vision:
    "Aspire to become an exceptional leader of innovative quality products and services that improve the quality of life for people everywhere.",
  values: [
    {
      title: "Quality Assurance",
      description:
        "We strive to provide the highest quality services for client satisfaction.",
    },
    {
      title: "Innovation",
      description:
        "We approach every venture with creativity, craftsmanship, and continuous improvement.",
    },
    {
      title: "Experience",
      description:
        "Decades of operating experience across industries strengthen every decision we make.",
    },
  ],
} as const;

export const aboutCharitableTrust = {
  eyebrow: "Community Responsibility",
  title: "RR Charitable Trust",
  image: assets.trust,
  paragraphs: [
    "Apart from our business divisions, we also operate the RR Charitable Trust. It is one of the leading non-government organisations striving hard to offer assistance to the weaker sections of society.",
    "RR Trust works towards building a sustainable model of existence among low socio-economic communities, migrant workers, orphans, and underprivileged families. Our purpose is to uplift living standards by offering basic living essentials and helping people become independent through welfare programmes.",
    "Making people self-reliant — and able to live with respect and dignity — is what we aim to achieve. For this purpose, our team of professionals organises programmes, trainings, and support groups focused on community development and capacity building, especially in the urban slums of Hyderabad.",
  ],
  pillars: [
    "Education & capacity building",
    "Healthcare access",
    "Food distribution",
    "Community development",
  ],
  metrics: [
    { label: "Families Supported", display: "Thousands" },
    { label: "Education Programs", display: "Ongoing" },
    { label: "Healthcare Camps", display: "Community" },
    { label: "Food Distribution", display: "Regular" },
  ],
} as const;

export const aboutJourney = [
  {
    year: "1980",
    title: "Foundation",
    description:
      "Red Rose Tobacco begins in Hyderabad as a modest manufacturing and sales unit — the seed of today’s Group.",
    image: assets.hq,
  },
  {
    year: "Growth",
    title: "Manufacturing Expansion",
    description:
      "Inclusive entrepreneurship and disciplined leadership expand capacity and market presence across South India.",
    image: assets.factory,
  },
  {
    year: "Scale",
    title: "Diversification",
    description:
      "Consumer brands in pan masala and spices establish Red Rose as a household name built on quality.",
    image: assets.divisions.panMasala,
  },
  {
    year: "Build",
    title: "Real Estate",
    description:
      "Construction and realty divisions deliver homes, villas, and commercial projects of lasting value.",
    image: assets.whoWeAre.realEstateTower,
  },
  {
    year: "Host",
    title: "Hospitality",
    description:
      "Premium convention and celebration venues elevate weddings, corporate events, and landmark occasions.",
    image: assets.divisions.hospitality,
  },
  {
    year: "Care",
    title: "Healthcare",
    description:
      "WIIZ Health Tech expands the Group into precision medical and ophthalmic equipment.",
    image: assets.health,
  },
  {
    year: "Today",
    title: "A Diversified Group",
    description:
      "Seven verticals, eleven companies, and a lasting commitment to community — still guided by founding values.",
    image: assets.whoWeAre.communityImpact,
  },
] as const;

export const aboutCulturePillars = [
  {
    title: "Innovation",
    description:
      "We approach every venture with creativity, craftsmanship, and continuous improvement.",
  },
  {
    title: "Integrity",
    description:
      "Ethical decisions and transparent partnerships remain the foundation of our growth.",
  },
  {
    title: "Customer Trust",
    description:
      "We strive to provide the highest quality services for lasting client satisfaction.",
  },
  {
    title: "Teamwork",
    description:
      "Experienced professionals across companies work in sync to deliver on-time excellence.",
  },
  {
    title: "Long-term Relationships",
    description:
      "Decades of operating experience strengthen every partnership we build.",
  },
] as const;

export const aboutLeadershipPhilosophy = {
  quote:
    "Our main aim is to offer excellent services to the people — with skilled professionals working in sync to deliver hassle-free, on-time service.",
  attribution: "Syed Hameed Uddin",
  role: "Chairman, Red Rose Group of Companies",
  philosophy:
    "Inclusive entrepreneurship transformed a modest manufacturing unit into a diversified Group — guided by quality without compromise and a commitment to prosperous communities.",
} as const;

export const aboutOverviewStats = [
  { value: 1980, suffix: "", label: "Founded", detail: "Hyderabad" },
  { value: 34, suffix: "+", label: "Years", detail: "Of excellence" },
  { value: 11, suffix: "+", label: "Companies", detail: "Across the Group" },
  { value: 7, suffix: "", label: "Verticals", detail: "Diversified industries" },
] as const;
