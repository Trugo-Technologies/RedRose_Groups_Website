import { assets } from "@/lib/data";

export type CompanyProduct = {
  name: string;
  description: string;
  image: string;
};

export type CompanyCertification = {
  name: string;
  description: string;
};

export type CompanyProfile = {
  id: string;
  name: string;
  logo: string;
  category: string;
  description: string;
  heroImage: string;
  highlights: string[];
  website: string;
};

export const companyCategories = [
  "Consumer Brands",
  "Real Estate",
  "Hospitality",
  "Healthcare",
  "LED & Electrical",
  "Social Impact",
] as const;

export const companiesPageStats = [
  { value: 34, suffix: "+", label: "Years" },
  { value: 7, suffix: "+", label: "Divisions" },
  { value: 500, suffix: "+", label: "Employees" },
  { value: 400, suffix: "K+", label: "Outlets" },
] as const;

export const companyProfiles: CompanyProfile[] = [
  {
    id: "rr-pan-masala",
    name: "Red Rose Pan Masala",
    logo: "RP",
    category: "Pan Masala",
    description:
      "Red Rose Pan Masala and Unique Pan Masala represent one of the group's oldest and most recognized businesses. With a strong distribution network and a commitment to quality, the division has earned lasting customer trust.",
    heroImage: assets.panMasala,
    highlights: [
      "Trusted Brand",
      "Extensive Distribution Network",
      "In-house Quality Standards",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    id: "rr-fmcg",
    name: "Red Rose Home Industries",
    logo: "RF",
    category: "FMCG",
    description:
      "Red Rose Home Industries manufactures premium spices and food products using modern manufacturing practices and stringent quality standards.",
    heroImage: assets.fmcg,
    highlights: [
      "Premium Food Products",
      "Quality Manufacturing",
      "Wide Distribution Network",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    id: "rr-real-estate",
    name: "Red Rose Constructions & Real Estates",
    logo: "RE",
    category: "Real Estate",
    description:
      "Red Rose Constructions & Real Estates develops residential, commercial, and luxury housing projects with a focus on quality construction and modern infrastructure.",
    heroImage: assets.realEstate,
    highlights: [
      "Residential Projects",
      "Commercial Developments",
      "Modern Infrastructure",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    id: "rr-hospitality",
    name: "Red Rose Function Palace",
    logo: "RH",
    category: "Hospitality",
    description:
      "The hospitality division operates premium convention and event venues designed to host weddings, celebrations, and corporate events with world-class facilities.",
    heroImage: assets.hospitality,
    highlights: [
      "Premium Convention Halls",
      "Event Management Facilities",
      "Prime Locations",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    id: "rr-led",
    name: "WIIZ LED & Electricals",
    logo: "WL",
    category: "LED & Electrical",
    description:
      "WIIZ LED & Electricals delivers innovative LED lighting solutions through advanced manufacturing and years of international market experience.",
    heroImage: assets.led,
    highlights: [
      "LED Lighting Solutions",
      "Modern Manufacturing",
      "International Expertise",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    id: "rr-healthcare",
    name: "WIIZ Health Tech",
    logo: "WH",
    category: "Healthcare",
    description:
      "WIIZ Health Tech manufactures and supplies advanced ophthalmic and surgical equipment with a strong commitment to quality and innovation.",
    heroImage: assets.health,
    highlights: [
      "Medical Equipment",
      "Ophthalmic Solutions",
      "Trusted Healthcare Technology",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    id: "rr-trust",
    name: "RR Charitable Trust",
    logo: "RT",
    category: "Charitable Trust",
    description:
      "RR Charitable Trust supports education, healthcare, community welfare, and social development through meaningful initiatives that positively impact society.",
    heroImage: assets.trust,
    highlights: [
      "Community Welfare",
      "Education Support",
      "Healthcare Initiatives",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
];

export type GroupPortfolioCategory =
  | "Consumer Brands"
  | "Real Estate"
  | "Hospitality"
  | "Healthcare"
  | "LED & Electrical"
  | "Social Impact";

export type GroupPortfolioCompany = {
  id: string;
  name: string;
  category: GroupPortfolioCategory;
  description: string;
  logo: string;
  image: string;
  website: string;
  featured?: boolean;
  accent: string;
};

export const groupPortfolioStats = [
  { value: 34, suffix: "+", label: "Years of Excellence" },
  { value: 11, suffix: "+", label: "Companies" },
  { value: 7, suffix: "+", label: "Business Divisions" },
  { value: null, display: "Millions", label: "Customers Served" },
] as const;

export const groupPortfolioCompanies: GroupPortfolioCompany[] = [
  {
    id: "rr-pan-masala",
    name: "RR Pan Masala",
    category: "Consumer Brands",
    description:
      "Premium pan masala brands with deep distribution across South India.",
    logo: "/images/logos/rr-pan-masala.png",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    featured: true,
    accent: "#8B1518",
  },
  {
    id: "rr-spices",
    name: "RR Spices",
    category: "Consumer Brands",
    description:
      "Natural spices and masalas crafted with strict quality standards.",
    logo: "/images/logos/rr-spices.png",
    image:
      "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    accent: "#9A3412",
  },
  {
    id: "red-rose-mart",
    name: "Red Rose Mart",
    category: "Consumer Brands",
    description:
      "Everyday retail essentials for families across neighbourhood markets.",
    logo: "/images/logos/red-rose-mart.png",
    image:
      "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    accent: "#B91C1C",
  },
  {
    id: "rr-roti-ghar",
    name: "RR Roti Ghar",
    category: "Consumer Brands",
    description:
      "Food service brand focused on wholesome, accessible meals.",
    logo: "/images/logos/rr-roti-ghar.png",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    accent: "#C2410C",
  },
  {
    id: "rr-homes",
    name: "RR Homes",
    category: "Real Estate",
    description:
      "Lifestyle residential communities designed for modern Hyderabad living.",
    logo: "/images/logos/rr-homes.png",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    featured: true,
    accent: "#1D4ED8",
  },
  {
    id: "red-rose-valley",
    name: "Red Rose Valley",
    category: "Real Estate",
    description:
      "Premium villa developments shaped by quality and lasting value.",
    logo: "/images/logos/red-rose-valley.png",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosevalley.com/",
    accent: "#C9A227",
  },
  {
    id: "red-rose-palace",
    name: "Red Rose Palace",
    category: "Hospitality",
    description:
      "Convention and celebration venues for weddings and corporate events.",
    logo: "/images/logos/red-rose-palace.png",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f29da8c2d9?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    accent: "#8B1518",
  },
  {
    id: "wiiz-health",
    name: "WIIZ Health Tech",
    category: "Healthcare",
    description:
      "Precision medical equipment for surgical and ophthalmic care.",
    logo: "/images/logos/wiiz-health-tech.png",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    featured: true,
    accent: "#0891B2",
  },
  {
    id: "wiiz-led",
    name: "WIIZ LED",
    category: "LED & Electrical",
    description:
      "BIS & ISO registered LED lighting solutions for modern spaces.",
    logo: "/images/logos/wiiz-led.png",
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    accent: "#16A34A",
  },
  {
    id: "wiiz",
    name: "WIIZ Electronics",
    category: "LED & Electrical",
    description:
      "Electronics brand extending the Group’s lighting and power expertise.",
    logo: "/images/logos/wiiz.png",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    accent: "#2563EB",
  },
  {
    id: "rr-trust",
    name: "RR Charitable Trust",
    category: "Social Impact",
    description:
      "Community programmes supporting education, food, and healthcare access.",
    logo: "/images/logos/rr-charitable-trust.png",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    accent: "#EA580C",
  },
];

export const groupPortfolioCategories: GroupPortfolioCategory[] = [
  "Consumer Brands",
  "Real Estate",
  "Hospitality",
  "Healthcare",
  "LED & Electrical",
  "Social Impact",
];

/** Editorial portfolio navigator + vertical showcase data */
export const portfolioNavItems = [
  { id: "pan-masala", label: "Pan Masala" },
  { id: "fmcg", label: "FMCG" },
  { id: "real-estate", label: "Real Estate" },
  { id: "hospitality", label: "Hospitality" },
  { id: "healthcare", label: "Healthcare" },
  { id: "led", label: "LED & Electrical" },
  { id: "social-impact", label: "Social Impact" },
] as const;

export const portfolioHeroStats = [
  { value: 34, suffix: "+", label: "Years" },
  { value: 11, suffix: "+", label: "Companies" },
  { value: 7, suffix: "", label: "Business Verticals" },
] as const;

export const portfolioGrowthTimeline = [
  {
    year: "1980",
    title: "Red Rose Tobacco",
    description: "A modest beginning in Hyderabad that planted the seed of the Group.",
  },
  {
    year: "Expansion",
    title: "Multi-Company Growth",
    description: "Operations scale across South India with new manufacturing capacity.",
  },
  {
    year: "Diversification",
    title: "Consumer Brands",
    description: "Pan masala and spices establish Red Rose as a household name.",
  },
  {
    year: "Hospitality",
    title: "Celebration Venues",
    description: "Premium convention and event spaces elevate landmark occasions.",
  },
  {
    year: "Healthcare",
    title: "Medical Technology",
    description: "WIIZ Health Tech brings precision equipment to clinical care.",
  },
  {
    year: "Today",
    title: "A Diversified Group",
    description: "Seven verticals, eleven companies, and lasting community trust.",
  },
] as const;

export const portfolioPresenceMetrics = [
  { value: 34, suffix: "+", label: "Years", detail: "Of consistent growth" },
  { value: 11, suffix: "", label: "Companies", detail: "Across the Group" },
  { value: 7, suffix: "", label: "Verticals", detail: "Diversified industries" },
  {
    value: null,
    display: "Millions",
    label: "Customers",
    detail: "Reached every year",
  },
  {
    value: null,
    display: "Pan-India",
    label: "Operations",
    detail: "Trusted regional presence",
  },
] as const;

/** @deprecated use groupPortfolioCompanies */
export const groupCompanyLogos = groupPortfolioCompanies.map((c) => ({
  name: c.name,
  image: c.logo,
}));

/** @deprecated replaced by group portfolio */
export const groupCertifications = [
  {
    name: "ISO",
    description: "International quality management frameworks across group operations.",
    image: assets.hq,
  },
  {
    name: "FSSAI",
    description: "Food safety compliance for consumer and manufacturing verticals.",
    image: assets.fmcg,
  },
  {
    name: "GMP",
    description: "Good manufacturing practices embedded in production systems.",
    image: assets.panMasala,
  },
  {
    name: "Export",
    description: "Market-ready quality standards for outbound commercial readiness.",
    image: assets.led,
  },
  {
    name: "Quality",
    description: "Group-wide excellence benchmarks across products and services.",
    image: assets.health,
  },
] as const;
