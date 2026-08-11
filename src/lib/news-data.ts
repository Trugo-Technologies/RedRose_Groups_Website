import { assets } from "@/lib/data";

/** Curated editorial imagery — topic-matched, not repeated corporate stock */
const newsImages = {
  foodAid:
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80",
  manufacturing:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
  leadershipMeeting:
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
  healthcare:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
  womenEmpowerment:
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80",
  hospitalityEvent:
    "https://images.unsplash.com/photo-1519167758481-83f15083c2c3?auto=format&fit=crop&w=1400&q=80",
  education:
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
  businessGrowth:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
  communityHands:
    "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80",
  factoryFloor:
    "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80",
  brandCraft:
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
  employeePortrait:
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80",
} as const;

export const newsroomStats = [
  { value: "58+", label: "Articles" },
  { value: "7", label: "Categories" },
  { value: "Weekly", label: "Updated" },
  { value: "1980", label: "Since" },
] as const;

export const newsFeaturedStory = {
  category: "Featured Story",
  title: "Fighting Hunger with Humanity",
  excerpt:
    "A closer look at Red Rose Group's community outreach initiatives and the impact created through the RR Charitable Trust.",
  image: newsImages.foodAid,
  href: "/news",
} as const;

export const newsLatestStories = [
  {
    id: "csr-food",
    category: "CSR",
    date: "15 Nov 2024",
    title: "CSR Food Distribution Across Hyderabad",
    excerpt:
      "Free food counters and packet drives supporting hunger-needy families across the city.",
    image: assets.blog.hunger,
    href: "/news",
    size: "large" as const,
  },
  {
    id: "manufacturing",
    category: "Manufacturing",
    date: "02 Oct 2024",
    title: "New Manufacturing Facility Strengthens Capacity",
    excerpt:
      "Expanded production infrastructure supporting quality and scale across consumer brands.",
    image: newsImages.manufacturing,
    href: "/news",
    size: "medium" as const,
  },
  {
    id: "chairman",
    category: "Leadership",
    date: "18 Sep 2024",
    title: "Chairman Interview: Building Trust Across Generations",
    excerpt:
      "Syed Hameed Uddin reflects on entrepreneurship, service, and the Group's next chapter.",
    image: assets.chairman,
    href: "/about#founders-desk",
    size: "medium" as const,
  },
  {
    id: "healthcare",
    category: "Healthcare",
    date: "05 Aug 2024",
    title: "Healthcare Expansion Through WIIZ Health Tech",
    excerpt:
      "Precision medical equipment advancing surgical and ophthalmic care.",
    image: assets.health,
    href: "/news",
    size: "small" as const,
  },
  {
    id: "women",
    category: "Community",
    date: "22 Jul 2024",
    title: "Women's Empowerment Through Skill Development",
    excerpt:
      "Programmes that open pathways to dignity, independence, and opportunity.",
    image: newsImages.womenEmpowerment,
    href: "/news",
    size: "small" as const,
  },
  {
    id: "hospitality",
    category: "Hospitality",
    date: "10 Jun 2024",
    title: "Hospitality Milestone: Celebrations of Distinction",
    excerpt:
      "Premium venues elevating weddings, conventions, and corporate gatherings.",
    image: assets.divisions.hospitality,
    href: "/news",
    size: "large" as const,
  },
  {
    id: "education",
    category: "CSR",
    date: "28 May 2024",
    title: "Community Education Opens New Pathways",
    excerpt:
      "Capacity-building initiatives helping children and families move forward.",
    image: assets.blog.education,
    href: "/news",
    size: "medium" as const,
  },
  {
    id: "growth",
    category: "Business",
    date: "12 Apr 2024",
    title: "Business Growth Across Diversified Verticals",
    excerpt:
      "How disciplined expansion continues to strengthen Red Rose Group.",
    image: assets.whoWeAre.realEstateTower,
    href: "/news",
    size: "small" as const,
  },
] as const;

export const newsCategories = [
  { name: "CSR", count: 14, icon: "Heart" },
  { name: "Community Development", count: 11, icon: "Users" },
  { name: "Leadership", count: 8, icon: "Mic" },
  { name: "Business Updates", count: 12, icon: "TrendingUp" },
  { name: "Healthcare", count: 6, icon: "HeartPulse" },
  { name: "Hospitality", count: 5, icon: "Building2" },
  { name: "Manufacturing", count: 7, icon: "Factory" },
  { name: "Events", count: 9, icon: "Calendar" },
] as const;

export const newsImpactCounters = [
  { value: 12000, suffix: "+", label: "Lives Impacted" },
  { value: 150, suffix: "+", label: "Community Programs" },
  { value: 40, suffix: "+", label: "CSR Initiatives" },
  { value: 7, suffix: "", label: "Focus Areas" },
] as const;

export const newsVideoStories = [
  {
    title: "Community Outreach",
    image: newsImages.communityHands,
  },
  {
    title: "Manufacturing Excellence",
    image: newsImages.factoryFloor,
  },
  {
    title: "Hospitality Experience",
    image: newsImages.hospitalityEvent,
  },
  {
    title: "Leadership Message",
    image: newsImages.leadershipMeeting,
  },
  {
    title: "Behind the Brand",
    image: newsImages.brandCraft,
  },
] as const;

export const newsEmployeeSpotlight = {
  name: "Ayesha Rahman",
  role: "Community Program Lead, RR Charitable Trust",
  quote:
    "Every programme we run begins with one question — how do we help someone live with more dignity tomorrow?",
  story:
    "From organising food distribution drives to coordinating education support groups in Hyderabad's urban communities, Ayesha leads with empathy and precision — ensuring Red Rose's social mission reaches the people who need it most.",
  image: newsImages.employeePortrait,
  href: "/news",
} as const;

export const newsTimeline = [
  {
    year: "2025",
    events: [
      "CSR Food Drive",
      "New Healthcare Partnership",
      "LED Manufacturing Expansion",
      "Leadership Summit",
    ],
  },
  {
    year: "2024",
    events: [
      "Hospitality Expansion",
      "New Product Launch",
      "Real Estate Development",
    ],
  },
] as const;
