export const contactOffices = [
  {
    id: "corporate",
    title: "Corporate Office",
    icon: "MapPin" as const,
    lines: [
      "Plot No.21,",
      "Type-A,",
      "Film Nagar,",
      "Jubilee Hills,",
      "Hyderabad – 500033",
    ],
    phone: "+91 40295 54000",
    phoneHref: "tel:+914029554000",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Plot+No.21+Type-A+Film+Nagar+Jubilee+Hills+Hyderabad+500033",
    embedUrl:
      "https://www.google.com/maps?q=Film+Nagar+Jubilee+Hills+Hyderabad+500033&output=embed",
    ctaLabel: "View Location",
    ctaHref:
      "https://www.google.com/maps/search/?api=1&query=Plot+No.21+Type-A+Film+Nagar+Jubilee+Hills+Hyderabad+500033",
  },
  {
    id: "head",
    title: "Head Office",
    icon: "Building2" as const,
    lines: ["LCH-65,", "Edi Bazaar,", "Hyderabad"],
    phone: null,
    phoneHref: null,
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=LCH-65+Edi+Bazaar+Hyderabad",
    embedUrl:
      "https://www.google.com/maps?q=Edi+Bazaar+Hyderabad&output=embed",
    ctaLabel: "Get Directions",
    ctaHref:
      "https://www.google.com/maps/search/?api=1&query=LCH-65+Edi+Bazaar+Hyderabad",
  },
  {
    id: "support",
    title: "Support",
    icon: "Mail" as const,
    lines: [],
    website: "www.redrosegroup.in",
    websiteHref: "https://www.redrosegroup.in",
    email: "response@rrmasala.com",
    emailHref: "mailto:response@rrmasala.com",
    hours: "Mon – Sat",
    hoursDetail: "9:00 AM – 6:00 PM",
    phone: null,
    phoneHref: null,
    mapsUrl: null,
    embedUrl: null,
    ctaLabel: "Send Email",
    ctaHref: "mailto:response@rrmasala.com",
  },
] as const;

export const quickContacts = [
  {
    id: "call",
    title: "Call Us",
    description: "+91 40295 54000",
    href: "tel:+914029554000",
    icon: "Phone" as const,
  },
  {
    id: "email",
    title: "Email Us",
    description: "response@rrmasala.com",
    href: "mailto:response@rrmasala.com",
    icon: "Mail" as const,
  },
  {
    id: "visit",
    title: "Visit Us",
    description: "Corporate Office",
    href: "#locations",
    icon: "MapPin" as const,
  },
  {
    id: "whatsapp",
    title: "WhatsApp",
    description: "Chat with us instantly",
    href: "https://wa.me/914029554000",
    icon: "MessageCircle" as const,
  },
] as const;

export const businessEnquiryTopics = [
  "Business Partnerships",
  "Dealership",
  "Distributorship",
  "Investments",
  "Corporate Collaborations",
] as const;

export const contactFaqs = [
  {
    question: "Where is your corporate office?",
    answer:
      "Our Corporate Office is at Plot No.21, Type-A, Film Nagar, Jubilee Hills, Hyderabad – 500033.",
  },
  {
    question: "What are your working hours?",
    answer:
      "Our support team is available Monday to Saturday, from 9:00 AM to 6:00 PM.",
  },
  {
    question: "How can I become a distributor?",
    answer:
      "Share your interest through the contact form or email response@rrmasala.com with your company details. Our business team will guide you through the distributorship process.",
  },
  {
    question: "How quickly will I receive a response?",
    answer:
      "We aim to respond to most enquiries within 1–2 business days. Urgent matters can be directed to our phone support line.",
  },
  {
    question: "Which departments can I contact?",
    answer:
      "You can reach us for partnerships, dealership, distributorship, investments, corporate collaborations, and general support. Use the subject field so we can route your message correctly.",
  },
] as const;

export const contactTrustStats = [
  { value: "30+", label: "Years" },
  { value: "12+", label: "Companies" },
  { value: "500+", label: "Employees" },
  { value: "100K+", label: "Customers" },
] as const;
