export type Project = {
  slug: string;
  name: string;
  industry: string;
  image: string;
  services: string[];
  challenge: string;
  solution: string;
  result?: string;
  projectUrl?: string;
  year?: string;
  technology: string[];
  featured: boolean;
  status: "Live" | "Completed" | "In Development" | "Strategy Only" | "Campaign Management" | "Social Media Management" | "Personal Project";
  relationshipType: "Client Project" | "Employment Experience" | "Freelance Project" | "Personal Project" | "Consulting" | "Creator Management";
  category: "Website Development" | "Performance Marketing" | "Creator Growth" | "Connected Growth";
  metricsVerified?: boolean;
  socialProfileUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "jiev-retreats",
    name: "Jiev Retreats",
    industry: "Luxury travel",
    image: "/assets/logos/jiev.jpg",
    services: ["Experience strategy", "Landing pages", "Performance marketing"],
    challenge: "Position a premium retreat experience around value rather than price.",
    solution: "A focused digital journey connecting story-led creative, clearer offers and high-intent acquisition paths.",
    technology: ["Figma", "Meta Ads", "Analytics"],
    featured: true,
    status: "Live",
    relationshipType: "Client Project",
    category: "Connected Growth",
  },
  {
    slug: "sortify-stays",
    name: "Sortify Stays",
    industry: "Hospitality",
    image: "/assets/logos/sortify-stays.png",
    services: ["Conversion strategy", "Campaign systems", "Experience design"],
    challenge: "Turn existing attention into a more coherent path to enquiries and bookings.",
    solution: "Aligned brand narrative, landing-page structure and campaign journeys around commercial intent.",
    technology: ["Figma", "Google Ads", "Meta Ads", "Analytics"],
    featured: true,
    status: "Strategy Only",
    relationshipType: "Consulting",
    category: "Performance Marketing",
  },
  {
    slug: "vibes-inn",
    name: "Vibes Inn",
    industry: "Hospitality",
    image: "/assets/logos/vibes-inn.png",
    services: ["Brand experience", "Demand generation", "Conversion optimisation"],
    challenge: "Create a unified acquisition experience across fragmented discovery channels.",
    solution: "A clearer destination story supported by coordinated search, social and landing-page journeys.",
    technology: ["Google Ads", "Meta Ads", "Analytics"],
    featured: true,
    status: "Campaign Management",
    relationshipType: "Employment Experience",
    category: "Performance Marketing",
  },
  {
    slug: "latin-groove-india",
    name: "Latin Groove India",
    industry: "Culture & events",
    image: "/assets/logos/latin-groove.jpg",
    services: ["Campaign strategy", "Creative direction", "Paid social"],
    challenge: "Extend event discovery beyond an established local audience.",
    solution: "A concise event funnel pairing culture-led creative with sequenced audience activation.",
    technology: ["Instagram", "YouTube", "Meta Ads"],
    featured: false,
    status: "Completed",
    relationshipType: "Client Project",
    category: "Performance Marketing",
  },
  {
    slug: "take-me-out",
    name: "Take Me Out",
    industry: "Consumer technology",
    image: "/assets/logos/take-me-out.jpg",
    services: ["Funnel strategy", "Lifecycle journeys", "Interface optimisation"],
    challenge: "Reduce friction in the journey from first visit to active use.",
    solution: "Simplified onboarding paths and measurement points designed around meaningful activation.",
    technology: ["Figma", "Analytics", "Lifecycle marketing"],
    featured: false,
    status: "Completed",
    relationshipType: "Client Project",
    category: "Connected Growth",
  },
  {
    slug: "sindhi-panchayat",
    name: "Sindhi Panchayat",
    industry: "Community",
    image: "/assets/projects/sindhi-panchayat-placeholder.svg",
    services: ["Website planning", "Community-focused digital presence"],
    challenge: "Create an accessible digital home for a community organisation.",
    solution: "A structured project placeholder while the final scope and approved media are in development.",
    technology: ["Next.js", "Responsive design"],
    featured: false,
    status: "In Development",
    relationshipType: "Client Project",
    category: "Website Development",
  },
  {
    slug: "harshdeepsingh-io",
    name: "HarshdeepSingh.io",
    industry: "Interactive portfolio / Personal lab",
    image: "/assets/profile/harshdeep.jpg",
    services: ["Creative development", "Real-time 3D", "Scroll storytelling"],
    challenge: "Connect a multidisciplinary growth practice into one memorable and usable digital story.",
    solution: "A semantic Next.js experience with procedural 3D systems, reversible scroll choreography and conversion architecture.",
    technology: ["Next.js", "React Three Fiber", "Three.js", "GSAP"],
    featured: true,
    status: "Personal Project",
    relationshipType: "Personal Project",
    category: "Website Development",
    projectUrl: "https://harshdeepsingh.io",
  },
  {
    slug: "jiah-bhardwaj-creator-growth",
    name: "Jiah Bhardwaj",
    industry: "Creator / Personal brand",
    image: "/assets/profile/jiah.png",
    services: ["Profile management", "Content planning", "Reel strategy", "Audience engagement"],
    challenge: "Create a clearer creator position and a more consistent approach to content performance.",
    solution: "Ongoing creator management focused on profile presentation, content quality, planning and audience engagement.",
    result: "Multiple reels crossed 100K–300K+ views, with the highest-performing reel reaching 326K+ views.",
    technology: ["Instagram", "Meta"],
    featured: false,
    status: "Social Media Management",
    relationshipType: "Creator Management",
    category: "Creator Growth",
    metricsVerified: true,
  },
  {
    slug: "dev-singh-creator-growth",
    name: "Dev Singh",
    industry: "Creator / Personal brand",
    image: "/assets/profile/dev-singh.png",
    services: ["Profile management", "Content planning", "Performance content"],
    challenge: "Build a more intentional digital presence through planned, performance-aware content.",
    solution: "Ongoing content planning and profile management shaped by audience response.",
    result: "The highest-performing reel reached 4.7 million+ views.",
    technology: ["Instagram", "Meta"],
    featured: false,
    status: "Social Media Management",
    relationshipType: "Creator Management",
    category: "Creator Growth",
    metricsVerified: true,
  },
];

export const serviceGroups = [
  {
    id: "website-development",
    eyebrow: "Experience / 01",
    title: "Websites Built to Impress. Engineered to Convert.",
    description: "Premium digital experiences where positioning, interaction and technical performance work toward the same business goal.",
    items: ["Premium business websites", "Landing pages", "Ecommerce experiences", "Interactive 3D websites", "Conversion-focused redesigns"],
  },
  {
    id: "performance-marketing",
    eyebrow: "Acquisition / 02",
    title: "Qualified Traffic. Measured Growth.",
    description: "Campaigns built around leads, sales and profitable customer acquisition—not vanity metrics.",
    items: ["Meta Ads", "Google Ads", "Lead generation", "Funnel strategy", "Retargeting", "Creative testing", "Campaign optimisation"],
  },
  {
    id: "creator-growth",
    eyebrow: "Content / 03",
    title: "Content That Builds Attention, Trust and Community.",
    description: "Profile, content and social systems shaped around consistent, sustainable audience growth.",
    items: ["Profile management", "Creator strategy", "Content planning", "Reel strategy", "Profile optimisation", "Caption direction", "Audience engagement", "Performance content"],
  },
] as const;

export const processSteps = [
  ["Discover", "Understand the business, customer, objective and current bottlenecks."],
  ["Design", "Create the positioning, experience and conversion journey."],
  ["Build", "Develop the website, tracking and campaign infrastructure."],
  ["Grow", "Launch, test, optimise and scale."],
] as const;

export const approvedMetrics = [
  { value: "20+", label: "Campaigns Managed" },
  { value: "3+", label: "Years of Experience" },
  { value: "500+", label: "Qualified Meta and Google Leads" },
  { value: "100K+", label: "Lead Pipelines" },
] as const;

export const creators = [
  {
    slug: "jiah-bhardwaj",
    name: "Jiah Bhardwaj",
    handle: "@jiahbhardwaj",
    niche: "Personal brand",
    image: "/assets/profile/jiah.png",
    relationshipType: "Creator Management",
    description: "Profile positioning, content quality, planning and audience engagement for a growing creator brand.",
    verifiedHighlights: ["Multiple reels crossed 100K–300K+ views", "Highest-performing reel reached 326K+ views"],
  },
  {
    slug: "dev-singh",
    name: "Dev Singh",
    handle: "@devsingh",
    niche: "Personal brand",
    image: "/assets/profile/dev-singh.png",
    relationshipType: "Creator Management",
    description: "Content planning, profile management and performance-focused social growth.",
    verifiedHighlights: ["Highest-performing reel reached 4.7 million+ views"],
  },
] as const;

export const experience = [
  { period: "January 2026 — Present", role: "Digital Marketing Executive", company: "Vibes Inn", summary: "Facebook, Instagram and Google advertising, audience targeting, tracking, budgeting, optimisation, analysis and weekly reporting." },
  { period: "June 2026 — Present", role: "Freelance Digital Marketer", company: "Sortify Stays", summary: "Strategy and consulting, Meta advertising planning, customer targeting and traveller and corporate audience strategy." },
  { period: "2024 — October 2025", role: "Managing Director", company: "Ki-Tech Vista Pvt. Ltd.", summary: "Built and operated an education company across marketing, sales, hiring, course development, partnerships, lead generation and brand operations." },
  { period: "2023 — 2024", role: "Co-Partner, Shareholder & former Team Lead", company: "Vidyapeeth Skill Intern", summary: "Led counsellors, lead conversion, outreach, institutional partnerships, team training, admissions and sales." },
  { period: "2023", role: "Business Development Associate", company: "Rinex Technology Pvt. Ltd.", summary: "Student workshops, registrations, event promotion, lead handling, operations and business development." },
] as const;

export const education = [
  "B.Tech in Computer Science Engineering — Vellore Institute of Technology, Bhopal",
  "Digital Marketing and AI certification — Learnmize",
] as const;

export const accomplishments = [
  "Core Member, ADVITYA University Techno Cultural Promotion Team",
  "6th Rank, National Coding Workshop — GEEK-Week Local",
] as const;

export const skillGroups = {
  "Growth & marketing": ["Meta Ads", "Google Ads", "Audience strategy", "Lead generation", "Campaign optimisation", "Reporting"],
  "Experience & technology": ["Next.js", "JavaScript", "Java", "HTML", "CSS", "Analytics", "Website tracking"],
  "Business": ["Sales", "Partnerships", "Team leadership", "Operations", "English", "Hindi", "Punjabi"],
} as const;

export const contactEmail = "harshdeepchanna16@gmail.com";
export const linkedinUrl = "https://www.linkedin.com/in/inharshdeepsingh/";
export const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919755994662"}`;
