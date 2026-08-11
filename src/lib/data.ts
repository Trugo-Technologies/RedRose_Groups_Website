const RR = "https://www.redrosegroup.in";

export const assets = {
  logoLight: "/images/brand/rr-logo-light.svg",
  logoDark: "/images/brand/rr-logo-dark.svg",
  hero: `${RR}/Content/Banners/122aa9976-bd36-4304-a14b-d1401cddb2ca.jpg`,
  heroAlt: `${RR}/Content/Banners/2b1be6618-2123-48d1-9b6f-c321a97b999b.jpg`,
  heroVideos: [
    "/video/video_1.mp4",
    "/video/video_2.mp4",
    "/video/video_3.mp4",
    "/video/video_4.mp4",
  ] as const,
  banner3: `${RR}/Content/Banners/33b13cb5d-f653-45ec-b845-5766e5e6b9f5.jpg`,
  banner4: `${RR}/Content/Banners/427fa8e45-204a-40ca-8732-537745dd0b5b.jpg`,
  aboutBg: `${RR}/Content/Upload/bg3.jpg`,
  factory: `${RR}/Content/Upload/fmcg.jpg`,
  chairman: "/images/leadership/chairman-syed-hameeduddin.png",
  hq: `${RR}/Content/Upload/bg2.jpg`,
  bg1: `${RR}/Content/Upload/bg1.jpg`,
  panMasala: `${RR}/Content/Upload/panmasala.jpg`,
  fmcg: `${RR}/Content/Upload/fmcg.jpg`,
  realEstate: `${RR}/Content/Upload/realestate.jpg`,
  hospitality: `${RR}/Content/Upload/hospitality.jpg`,
  led: `${RR}/Content/Upload/led.jpg`,
  health: `${RR}/Content/Upload/health.jpg`,
  trust: `${RR}/Content/Upload/trust.jpg`,
  whoWeAre: {
    realEstateTower: "/images/who-we-are/real-estate-tower.png",
    realEstateResidence: "/images/who-we-are/real-estate-residence.png",
    communityImpact: "/images/who-we-are/community-impact.png",
    fmcgSpices: "/images/who-we-are/fmcg-spices.png",
    panMasalaSpices: "/images/who-we-are/pan-masala-spices.png",
  },
  divisions: {
    panMasala: "/images/divisions/pan-masala-marble.png",
    fmcg: "/images/divisions/fmcg-spices-motion.png",
    hospitality: "/images/divisions/hospitality-palace.png",
  },
  team: {
    waqaruddin: "/images/leadership/syed-waqaruddin.png",
    sami: "/images/leadership/mohammed-sami-ur-rahman.png",
    imranuddin: "/images/leadership/syed-imranuddin.png",
    irfanuddin: "/images/leadership/syed-irfanuddin.png",
    zeeshanuddin: "/images/leadership/syed-zeeshanuddin.png",
    mujeeb: "/images/leadership/mohammed-mujeeb-ur-rahman.png",
  },
  logos: {
    logo2: `${RR}/Content/Upload/logo2.png`,
    logo3: `${RR}/Content/Upload/logo3.png`,
    logo4: `${RR}/Content/Upload/logo4.png`,
    logo5: `${RR}/Content/Upload/logo5.png`,
    logo6: `${RR}/Content/Upload/logo6.png`,
    logo7: `${RR}/Content/Upload/logo7.png`,
    logo9: `${RR}/Content/Upload/logo9.png`,
    logo10: `${RR}/Content/Upload/logo10.png`,
    logo11: `${RR}/Content/Upload/logo11.png`,
    logo12: `${RR}/Content/Upload/logo12.png`,
    logo13: `${RR}/Content/Upload/logo13.png`,
  },
  blog: {
    hunger: `${RR}/Content/BlogImages/1490b0098-d1ea-46d9-96a1-26c6924e61cf.jpg`,
    education: `${RR}/Content/BlogImages/235aebd03-1223-43b1-ab27-996be321188f.jpg`,
    teamwork: `${RR}/Content/BlogImages/30400a3ef-3db5-43df-9ba1-672335748beb.jpg`,
  },
} as const;

/** Homepage hero slides — title/subtitle paired with each video */
export const heroSlides = [
  {
    src: "/video/video_1.mp4",
    eyebrow: "Rooted in Quality",
    title: "Crafting Flavours That Endure",
    subtitle:
      "From carefully selected ingredients to trusted products, we bring quality and tradition together in every blend.",
  },
  {
    src: "/video/video_2.mp4",
    eyebrow: "Built for Tomorrow",
    title: "Creating Spaces for Better Living",
    subtitle:
      "Thoughtfully developed residential and commercial spaces shaped around quality, comfort, and lasting value.",
  },
  {
    src: "/video/video_3.mp4",
    eyebrow: "A Legacy of Trust",
    title: "A Tradition Known Across Generations",
    subtitle:
      "Built on decades of experience, our brands continue to bring consistency, quality, and trust to consumers.",
  },
  {
    src: "/video/video_4.mp4",
    eyebrow: "Hospitality with Heart",
    title: "Where Every Stay Feels Special",
    subtitle:
      "Thoughtful spaces, warm experiences, and attentive service come together to create memorable stays.",
  },
] as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Companies", href: "/companies" },
  { label: "Leadership", href: "/#leadership" },
  { label: "News", href: "/news" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const heroStats = [
  { value: 34, suffix: "+", label: "Years of Excellence" },
  { value: 7, suffix: "+", label: "Business Divisions" },
  { value: 500, suffix: "+", label: "Employees" },
  { value: null, display: "Millions", label: "of Customers" },
] as const;

export const statistics = [
  {
    icon: "Building2",
    value: 7,
    suffix: "+",
    label: "Business Divisions",
  },
  {
    icon: "MapPin",
    value: null,
    suffix: "",
    label: "Operations Across India",
  },
  {
    icon: "Users",
    value: 500,
    suffix: "+",
    label: "Employees",
  },
  {
    icon: "Star",
    value: 34,
    suffix: "+",
    label: "Years of Excellence",
  },
] as const;

export const aboutContent = {
  eyebrow: "Our Legacy",
  title: "About Red Rose Group",
  body: [
    "Established in 1980 as Red Rose Tobacco in Hyderabad, the company has grown into a diversified business group operating across multiple industries.",
    "Through innovation, quality, and customer trust, Red Rose Group continues to expand while maintaining strong ethical values and a commitment to excellence.",
    "The Chairman’s inclusive entrepreneurship developed a modest manufacturing unit into today’s multi-sector organisation spanning FMCG, Pan Masala, Real Estate, Hospitality, LED & Electrical, Healthcare, and social development.",
  ],
  badges: [
    "Established in 1980",
    "Diversified Business Group",
    "Trusted Brands",
    "Customer Focused",
  ],
  mission:
    "Passionately work towards meeting and exceeding our customers’ expectations through entrepreneurial development, thereby contributing to a prosperous society.",
  vision:
    "Aspire to become an exceptional leader of innovative quality products and services that improve the quality of life for people everywhere.",
  images: {
    headquarters: assets.hq,
    factory: assets.factory,
    chairman: assets.chairman,
  },
} as const;

export const businessVerticals = [
  {
    id: "pan-masala",
    name: "Pan Masala",
    category: "Pan Masala",
    description: "Premium pan masala trusted across a vast South Indian network.",
    image: assets.divisions.panMasala,
    website: "https://www.redrosegroup.in/Our-Companies",
    href: "/companies#rr-pan-masala",
  },
  {
    id: "fmcg",
    name: "FMCG",
    category: "FMCG",
    description: "Natural spices and everyday essentials with certified quality.",
    image: assets.divisions.fmcg,
    website: "https://www.redrosegroup.in/Our-Companies",
    href: "/companies#rr-fmcg",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    category: "Real Estate",
    description: "Residential and commercial developments built to last.",
    image: assets.whoWeAre.realEstateTower,
    website: "https://www.redrosegroup.in/Our-Companies",
    href: "/companies#rr-real-estate",
  },
  {
    id: "hospitality",
    name: "Hospitality",
    category: "Hospitality",
    description: "Celebration and convention venues for occasions of distinction.",
    image: assets.divisions.hospitality,
    website: "https://www.redrosegroup.in/Our-Companies",
    href: "/companies#rr-hospitality",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    category: "Healthcare",
    description: "Precision medical equipment for surgical and ophthalmic care.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    href: "/companies#rr-healthcare",
  },
  {
    id: "led",
    name: "LED & Electrical",
    category: "LED & Electrical",
    description: "Modern lighting solutions engineered for performance and efficiency.",
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1600&q=80",
    website: "https://www.redrosegroup.in/Our-Companies",
    href: "/companies#rr-led",
  },
  {
    id: "charitable-trust",
    name: "Charitable Trust",
    category: "Community Development",
    description: "Education, healthcare, and welfare programmes for communities in need.",
    image: assets.whoWeAre.communityImpact,
    website: "https://www.redrosegroup.in/Our-Companies",
    href: "/companies#rr-trust",
  },
] as const;

/** Homepage teaser — full portfolio lives on /companies */
export const homepageBusinessDivisions = businessVerticals.slice(0, 3);

/** Homepage logo strip — brands only, no descriptions */
export const trustedBrandLogos = [
  {
    name: "RR Pan Masala",
    logo: "/images/logos/rr-pan-masala.png",
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "RR Spices",
    logo: "/images/logos/rr-spices.png",
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "RR Homes",
    logo: "/images/logos/rr-homes.png",
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Wiiz LED",
    logo: "/images/logos/wiiz-led.png",
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Wiiz Health",
    logo: "/images/logos/wiiz-health-tech.png",
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Wiiz Realtors",
    logo: "/images/logos/wiiz.png",
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Red Rose Palace",
    logo: "/images/logos/red-rose-palace.png",
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Red Rose Valley",
    logo: "/images/logos/red-rose-valley.png",
    website: "https://www.redrosevalley.com/",
  },
  {
    name: "RR Roti Ghar",
    logo: "/images/logos/rr-roti-ghar.png",
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Red Rose Mart",
    logo: "/images/logos/red-rose-mart.png",
    website: "https://www.redrosegroup.in/Our-Companies",
  },
] as const;

export const whyChooseUs = [
  {
    title: "40+ Years of Excellence",
    description:
      "Established in 1980 and built through steady, responsible expansion across South India.",
    icon: "Clock",
  },
  {
    title: "Diversified Business Portfolio",
    description:
      "Operating across FMCG, Pan Masala, Real Estate, Hospitality, Healthcare, Lighting, and Community Development.",
    icon: "Layers",
  },
  {
    title: "Industry Certifications",
    description:
      "Quality-led manufacturing supported by recognised standards across group enterprises.",
    icon: "Award",
  },
  {
    title: "Trusted Manufacturing",
    description:
      "Disciplined production, distribution, and project delivery across consumer and industrial businesses.",
    icon: "Factory",
  },
  {
    title: "Customer-First Approach",
    description:
      "Hassle-free, on-time service delivered by experienced teams working in sync.",
    icon: "Handshake",
  },
  {
    title: "Community Impact",
    description:
      "Supporting society through education, healthcare, and charitable initiatives.",
    icon: "HeartHandshake",
  },
] as const;

export const trustHighlights = [
  { label: "Established in 1980" },
  { label: "Multiple Business Verticals" },
  { label: "Trusted Brands Across Industries" },
] as const;

export const timeline = [
  {
    year: "1980",
    title: "Founded",
    description:
      "Red Rose Tobacco begins in Hyderabad as the foundation of today’s group.",
    icon: "Flag",
    highlight: true,
  },
  {
    year: "Growth",
    title: "Expansion",
    description:
      "A modest unit grows into a multi-company organisation across South India.",
    icon: "TrendingUp",
    highlight: false,
  },
  {
    year: "Scale",
    title: "FMCG",
    description:
      "Red Rose Home Industries establishes certified spices manufacturing.",
    icon: "Package",
    highlight: true,
  },
  {
    year: "Build",
    title: "Real Estate",
    description:
      "Construction and realty divisions deliver homes and commercial projects.",
    icon: "Building2",
    highlight: false,
  },
  {
    year: "Care",
    title: "Healthcare",
    description:
      "Wiiz Health Tech expands the group into medical equipment manufacturing.",
    icon: "HeartPulse",
    highlight: false,
  },
  {
    year: "Today",
    title: "Diversified Group",
    description:
      "A trusted multi-industry group with a lasting commitment to community.",
    icon: "Layers",
    highlight: true,
  },
] as const;

export const featuredCompanies = [
  {
    name: "Red Rose Pan Masala",
    industry: "Pan Masala",
    description:
      "Category market leader with premium brands including 24 Carat, Boss, and RR Gold — supported by an in-house lab and perfumery.",
    logo: assets.logos.logo3,
    image: assets.panMasala,
    highlights: [
      "Trusted Brand",
      "Extensive Distribution",
      "In-house Quality Standards",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Red Rose Home Industries",
    industry: "FMCG · Spices",
    description:
      "A decade-plus spices manufacturing unit at Jalpalli producing 100% natural masalas, including signature Hyderabadi Biryani Masala.",
    logo: assets.logos.logo2,
    image: assets.fmcg,
    highlights: [
      "Premium Food Products",
      "Quality Manufacturing",
      "Wide Distribution Network",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Red Rose Constructions",
    industry: "Real Estate",
    description:
      "Approx. 5 million sft constructed in recent years — independent villas, commercial complexes, and luxury homes.",
    logo: assets.logos.logo5,
    image: assets.realEstate,
    highlights: [
      "Quality Construction",
      "Residential & Commercial",
      "Hyderabad Focus",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Wiiz Realtors LLP",
    industry: "Real Estate",
    description:
      "Developer of RR Homes at Gudimalkapur and Aditya Wiiz Lagoon at Kukatpally — lifestyle residential communities in Hyderabad.",
    logo: assets.logos.logo6,
    image: assets.banner3,
    highlights: [
      "Lifestyle Communities",
      "Modern Amenities",
      "Trusted Developer",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Wiizled Lights & Electricals",
    industry: "LED & Electrical",
    description:
      "BIS & ISO 9001:2015 registered LED venture with a modern factory at Mankhal IDA and market experience across the Middle East.",
    logo: assets.logos.logo7,
    image: assets.led,
    highlights: [
      "BIS & ISO Certified",
      "Modern Manufacturing",
      "Energy-Efficient Lighting",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
  {
    name: "Red Rose Function Palace",
    industry: "Hospitality",
    description:
      "An ultra-modern convention centre at Nampally in the heart of Hyderabad — strategic location with sought-after facilities.",
    logo: assets.logos.logo9,
    image: assets.hospitality,
    highlights: [
      "Prime Location",
      "Modern Convention Space",
      "Sought-after Facilities",
    ],
    website: "https://www.redrosegroup.in/Our-Companies",
  },
] as const;

export const chairmanMessage = {
  name: "Syed Hameed Uddin",
  role: "Chairman",
  organisation: "Red Rose Group of Companies",
  image: assets.chairman,
  shortMessage:
    "Our main aim is to offer excellent services to the people — with skilled professionals working in sync to deliver hassle-free, on-time service.",
  quote:
    "Our main aim is to offer excellent services to the people — with skilled professionals working in sync to deliver hassle-free, on-time service.",
  milestones: [
    { label: "1980", detail: "Founded in Hyderabad" },
    { label: "7+", detail: "Business Verticals" },
    { label: "34+", detail: "Years of Growth" },
  ],
  values: [
    "Quality without compromise",
    "Inclusive entrepreneurship",
    "Long-term customer trust",
  ],
  vision:
    "Aspire to become an exceptional leader of innovative quality products and services that improve the quality of life for people everywhere.",
  paragraphs: [
    {
      text: "Initially, a small tobacco sales and manufacturing company, Red Rose Tobacco, has now attained a diversified profile.",
      highlights: ["diversified profile"] as const,
    },
    {
      text: "Over the period of the last 34 years, the Red Rose Group Of Companies has ventured into different sectors and established multiple companies.",
      highlights: [
        "Red Rose Group Of Companies",
        "different sectors",
      ] as const,
    },
    {
      text: "Our main aim is to offer excellent services to the people. For this, our team of skilled and experienced professionals works in sync.",
      highlights: [
        "excellent services",
        "skilled and experienced professionals",
      ] as const,
    },
    {
      text: "You can definitely expect us to provide hassle-free on-time services. Join us on our journey of success today!",
      highlights: ["hassle-free on-time services"] as const,
    },
  ],
} as const;

export const leadership = [
  {
    name: "Syed Hameed Uddin",
    role: "Chairman",
    image: assets.chairman,
    statement:
      "Through inclusive entrepreneurship, he transformed a modest manufacturing unit into the diversified Red Rose Group of Companies we know today.",
  },
  {
    name: "Syed Waqaruddin",
    role: "Director",
    image: assets.team.waqaruddin,
    statement: "Guiding strategy across the Group’s diversified businesses.",
  },
  {
    name: "Mohammed Sami Ur Rahman",
    role: "Director",
    image: assets.team.sami,
    statement: "Upholding quality and operational discipline across enterprises.",
  },
  {
    name: "Syed Imranuddin",
    role: "Director",
    image: assets.team.imranuddin,
    statement: "Driving growth through reliability and lasting partnerships.",
  },
  {
    name: "Syed Irfanuddin",
    role: "Director",
    image: assets.team.irfanuddin,
    statement: "Supporting expansion while preserving standards of excellence.",
  },
  {
    name: "Syed Zeeshanuddin",
    role: "Director",
    image: assets.team.zeeshanuddin,
    statement: "Advancing innovation across the Group’s business verticals.",
  },
  {
    name: "Mohammed Mujeeb Ur Rahman",
    role: "Director",
    image: assets.team.mujeeb,
    statement: "Strengthening operations for sustainable long-term growth.",
  },
] as const;

export const csrContent = {
  title: "Building Better Communities",
  description:
    "RR Charitable Trust is a non-government organisation working towards a sustainable model of existence among low socio-economic communities, migrant workers, orphans, and underprivileged families — helping people live with respect and dignity.",
  image: assets.trust,
  pillars: [
    {
      title: "Education",
      description:
        "Programs and capacity-building initiatives that open pathways to empowerment for children and families.",
      icon: "GraduationCap",
    },
    {
      title: "Healthcare",
      description:
        "Community support that improves access to essential care and wellbeing for those who need it most.",
      icon: "HeartPulse",
    },
    {
      title: "Food Distribution",
      description:
        "Free food counters and food packet distribution for hunger-needy families across Hyderabad.",
      icon: "Utensils",
    },
    {
      title: "Community Development",
      description:
        "Training, welfare programs, and support groups focused on urban slums and struggling communities.",
      icon: "Users",
    },
  ],
} as const;

export const news = [
  {
    category: "CSR Initiative",
    date: "15 Nov",
    title: "Fighting Hunger with Humanity",
    excerpt:
      "Through free food counters and packet distribution, RR Charitable Trust supports hunger-needy families across Hyderabad.",
    image: assets.blog.hunger,
    href: "/news",
    icon: "Heart",
  },
  {
    category: "Community Development",
    date: "15 Nov",
    title: "Education – the pathway to better empowerment",
    excerpt:
      "Capacity-building programmes that open pathways to opportunity for children and families in underserved communities.",
    image: assets.blog.education,
    href: "/news",
    icon: "GraduationCap",
  },
  {
    category: "Culture",
    date: "15 Nov",
    title: "Importance of Teamwork for Business Success",
    excerpt:
      "How collaborative culture across Red Rose Group strengthens delivery, trust, and long-term growth.",
    image: assets.blog.teamwork,
    href: "/news",
    icon: "Users",
  },
] as const;

export const newsFocusAreas = [
  { label: "Education", icon: "BookOpen" },
  { label: "Healthcare", icon: "HeartPulse" },
  { label: "Community Development", icon: "Users" },
  { label: "Environment", icon: "Leaf" },
  { label: "Women Empowerment", icon: "PersonStanding" },
  { label: "Skill Development", icon: "ChartNoAxesColumn" },
  { label: "Food Distribution", icon: "Utensils" },
] as const;

export const newsImpactStats = [
  { value: "40+", label: "Initiatives" },
  { value: "12K+", label: "Lives Impacted" },
  { value: "07", label: "Focus Areas" },
] as const;

/** @deprecated kept for older imports during migration */
export const companies = featuredCompanies;
export const trustedLogos = featuredCompanies.map((c) => ({
  name: c.name,
  image: c.logo,
}));
export const aboutValues = [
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
] as const;
export const testimonials = [
  {
    quote:
      "Working with Red Rose Group has been an exceptional experience. Their professionalism and commitment to quality exceeded our expectations at every stage.",
    name: "Rahul Sharma",
    designation: "Project Director",
    company: "ABC Developers",
    city: "Hyderabad",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=80",
    logo: "/images/logos/rr-homes.png",
  },
  {
    quote:
      "Commendable work from the Red Rose Constructions team. We received excellent assistance throughout our housing project, with clarity and care.",
    name: "Abdul Rahman",
    designation: "Managing Partner",
    company: "Rahman Estates",
    city: "Hyderabad",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=240&q=80",
    logo: "/images/logos/rr-homes.png",
  },
  {
    quote:
      "Working with Wiiz LED was a pleasant experience. The team is committed to enriching the business relationship with reliable products and support.",
    name: "Mohd Yousuf Ali",
    designation: "Procurement Head",
    company: "Southern Infra",
    city: "Hyderabad",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=240&q=80",
    logo: "/images/logos/wiiz-led.png",
  },
  {
    quote:
      "The health equipment from Wiiz Health Tech was top-notch—durable, stable, and backed by a team that understands clinical requirements.",
    name: "Vishnu Vardan",
    designation: "Medical Superintendent",
    company: "CarePlus Hospitals",
    city: "Hyderabad",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=240&q=80",
    logo: "/images/logos/wiiz-health-tech.png",
  },
  {
    quote:
      "Red Rose Spices consistently delivers quality we can trust. Their reliability has made them a preferred partner for our retail network.",
    name: "Priya Menon",
    designation: "Category Manager",
    company: "FreshBasket Retail",
    city: "Bengaluru",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80",
    logo: "/images/logos/rr-spices.png",
  },
  {
    quote:
      "From planning to delivery, Red Rose Hospitality venues elevate every celebration. Guests consistently remark on the polish and professionalism.",
    name: "Sanjay Reddy",
    designation: "Event Director",
    company: "Occasions by Reddy",
    city: "Hyderabad",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
    logo: "/images/logos/red-rose-palace.png",
  },
] as const;
