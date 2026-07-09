"use client";

import { motion, useAnimation, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import AnimatedCounter from "./components/AnimatedCounter";
import {
  AudienceIcon,
  AutomationIcon,
  BrandIcon,
  CheckmarkIcon,
  DownloadIcon,
  EmailIcon,
  InstagramIcon,
  LinkedInIcon,
  MediaIcon,
  OptimizationIcon,
  QuoteIcon,
  ArrowRight,
  Star,
  StrategyIcon,
  TwitterIcon,
  WhatsAppIcon,
} from "./components/icons";
import ProjectCard from "./components/ProjectCard";
import SectionDivider from "./components/SectionDivider";
import SectionHeading from "./components/SectionHeading";
import { Project } from "./types";
import CreatorCard from "./components/CreatorCard";
import { ComponentType, SVGProps, useEffect, useRef } from "react";
import { useCursor } from "./components/CursorProvider";

import PremiumCinematicBackground from "./components/PremiumCinematicBackground";
const heroCounters = [
  { value: 18, label: "High-value campaigns launched", suffix: "+" },
  { value: 320, label: "Qualified leads delivered monthly", suffix: "+" },
  { value: 5, label: "Years shaping revenue growth", suffix: "+" },
];

const projects: Project[] = [
  {
    title: "Sortify Stays",
    industry: "Hospitality",
    image: "/assets/logos/sortify-stays.png",
    problem:
      "Existing bookings were stagnant despite steady web traffic and strong customer interest.",
    strategy:
      "Refined the brand narrative, rewired customer journeys, and launched performance-driven paid and email funnels.",
    execution:
      "Launched a refined digital experience, segmented ad campaigns across search and socials, and amplified retention with creative email flows.",
    results:
      "Bookings rose by 42% in 90 days while cost-per-booking decreased 27% through channel optimization.",
    metrics: {
      "Bookings": "+42%",
      "CPA": "-27%",
      "ROAS": "6.2x",
    },
    tools: ["Google Ads", "Meta", "HubSpot", "Figma"],
  },
  {
    title: "Vibes Inn",
    industry: "Brand Activation",
    image: "/assets/logos/vibes-inn.png",
    problem:
      "Guest acquisition was unfocused across marketplace listings and organic channels.",
    strategy:
      "Aligned messaging around lifestyle escapes, optimized conversions with persuasive destination creatives, and activated performance campaigns.",
    execution:
      "Built a cohesive brand presence, synchronized search and display campaigns, and tested landing page variants for higher intent.",
    results:
      "Revenue increased 34% with a 21% improvement in booking rate over two quarters.",
    metrics: {
      "Revenue": "+34%",
      "Booking Rate": "+21%",
      "Traffic": "+58%",
    },
    tools: ["Google Analytics", "Meta Ads", "ClickFunnels", "Canva"],
  },
  {
    title: "Jiev Retreats",
    industry: "Luxury Experiences",
    image: "/assets/logos/jiev.jpg",
    problem:
      "Premium packages were competing on price instead of emotional value for affluent travelers.",
    strategy:
      "Positioned offers through storytelling, audience refinement, and a high-touch retention cadence.",
    execution:
      "Designed premium landing experiences, launched segmented prospecting campaigns, and prioritized high-intent retargeting.",
    results:
      "Average order value climbed 18% and post-launch revenue exceeded target by 46%.",
    metrics: {
      "AOV": "+18%",
      "Revenue vs Target": "+46%",
      "Lead Quality": "+35%",
    },
    tools: ["LinkedIn", "Klavyio", "Figma", "GA4"],
  },
  {
    title: "Latin Groove India",
    industry: "Lifestyle Entertainment",
    image: "/assets/logos/latin-groove.jpg",
    problem:
      "Event awareness was limited to local audiences and digital reach was underperforming.",
    strategy:
      "Drove premium affinity audiences with culture-led content and a concise festival funnel.",
    execution:
      "Produced high-energy creatives, scaled paid social, and encouraged urgency with limited-ticket messaging.",
    results:
      "Ticket sales sold out three weeks earlier than forecast, with a 70% increase in new audience acquisition.",
    metrics: {
      "Sell-out Time": "-3 Weeks",
      "New Audience": "+70%",
      "Engagement": "+120%",
    },
    tools: ["Instagram", "YouTube", "Facebook Ads", "Figma"],
  },
  {
    title: "Take Me Out",
    industry: "Consumer App",
    image: "/assets/logos/take-me-out.jpg",
    problem:
      "Onboarding funnel drop-off was eroding potential monthly active users.",
    strategy:
      "Streamlined signup pathways, optimized onboarding touchpoints, and layered in contextual nurture messaging.",
    execution:
      "Redesigned flows for clarity, measured engagement at each touchpoint, and automated re-engagement campaigns.",
    results:
      "Funnel efficiency improved by 39% and activation rates climbed by 24%.",
    metrics: {
      "Funnel Efficiency": "+39%",
      "Activation Rate": "+24%",
      "MAU Stickiness": "+15%",
    },
    tools: ["Amplitude", "Google Ads", "Figma", "MailerLite"],
  },
];

const trustedByLogos = [
  { src: "/assets/logos/sortify-stays.png", alt: "Sortify Stays" },
  { src: "/assets/logos/vibes-inn.png", alt: "Vibes Inn" },
  { src: "/assets/logos/jiev.jpg", alt: "Jiev Retreats" },
  { src: "/assets/logos/latin-groove.jpg", alt: "Latin Groove India" },
  { src: "/assets/logos/take-me-out.jpg", alt: "Take Me Out" },
];

const creators = [
  {
    name: "Jiah Bhardwaj",
    handle: "@jiahbhardwaj",
    category: "Personal Brand",
    image: "/assets/profile/jiah.png",
    coverImage: "/assets/profile/jiah.png",
    objectPosition: "center 22%",
    overview: "Built and managed the creator's personal brand by improving Instagram strategy, content quality and audience engagement.",
    results: [
      "Multiple reels crossed 100K–300K+ views",
      "Highest performing reel achieved 326K+ views",
      "Improved creator positioning & audience engagement",
    ],
    platforms: ["Instagram", "Meta"],
  },
  {
    name: "Dev Singh",
    handle: "@devsingh",
    category: "Personal Brand",
    image: "/assets/profile/dev-singh.png",
    coverImage: "/assets/profile/dev-singh.png",
    objectPosition: "center 18%",
    overview: "Managed the creator's digital presence with optimized content planning and performance-focused growth.",
    results: [
      "Highest performing reel reached 4.7 Million+ views",
      "Increased audience reach and engagement",
    ],
    platforms: ["Instagram", "Meta"],
  },
];

type Skill = {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const skills: { [category: string]: Skill[] } = {
  "Strategy & Planning": [
    { name: "Growth Strategy", icon: StrategyIcon },
    { name: "Brand Positioning", icon: BrandIcon },
    { name: "Audience Segmentation", icon: AudienceIcon },
  ],
  "Execution & Optimization": [
    { name: "Paid Media Optimization", icon: MediaIcon },
    { name: "Conversion Rate Optimization", icon: OptimizationIcon },
    { name: "Email Automation", icon: AutomationIcon },
  ],
};

const services = [
  { title: "Google Ads", description: "Precision-targeted search, display, and YouTube campaigns that capture high-intent demand." },
  { title: "Meta Ads", description: "Creative-led Facebook and Instagram campaigns to build audiences and drive conversions." },
  { title: "Performance Marketing", description: "Holistic, data-driven campaign management focused on maximizing ROI and scalable growth." },
  { title: "SEO", description: "Technical and content strategies to build long-term organic visibility and authority." },
  { title: "GA4 & Google Tag Manager", description: "Robust analytics and tracking implementations for data clarity and actionable insights." },
  { title: "Landing Pages & CRO", description: "High-performance landing pages and continuous testing to convert traffic into revenue." },
  { title: "Email Marketing", description: "Automated funnels and nurture sequences that increase customer lifetime value." },
  { title: "Marketing Automation", description: "Integrated systems that streamline marketing efforts and improve efficiency." },
];

const resultsMetrics = [
  { value: 18, label: "Campaigns Launched", suffix: "+" },
  { value: 46, label: "Revenue Growth", suffix: "%" },
  { value: 320, label: "Leads Delivered", suffix: "+" },
  { value: 12, label: "Avg. CTR", suffix: "%" },
  { value: 5.8, label: "Avg. ROAS", suffix: "x" },
  { value: 78, label: "Traffic Increase", suffix: "%" },
];

const certificates = [
  "Google Ads Search Certification",
  "Meta Certified Media Buying Professional",
  "HubSpot Growth-Driven Design",
  "Google Analytics Individual Qualification",
  "LearnMize Growth Marketing",
];

const timeline = [
  { year: "2022", milestone: "Scaled hospitality brands with data-led campaign systems." },
  { year: "2023", milestone: "Delivered multi-channel growth for premium lifestyle and hospitality launches." },
  { year: "2024", milestone: "Led retention systems and automation for recurring revenue models." },
];

const testimonials = [
  { name: "CEO, Sortify Stays", quote: "Working with Harshdeep transformed our booking engine. His strategic approach delivered results that exceeded all expectations." },
  { name: "Founder, Jiev Retreats", quote: "The new brand positioning and campaign execution gave us the confidence to target the right clientele. A true partner in growth." },
  { name: "Marketing Lead, Take Me Out", quote: "Harshdeep's insights into our user funnel were invaluable. The improvements in activation rates speak for themselves." },
];

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#featured-projects" },
  { name: "Contact", href: "#contact" },
];

export default function Home() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 12, mass: 0.5 },
    },
  };

  const { setVariant } = useCursor();
  const marqueeControls = useAnimation();

  const heroRef = useRef<HTMLElement>(null);
  const mouseX = useSpring(0.5, { stiffness: 200, damping: 40 });
  const mouseY = useSpring(0.5, { stiffness: 200, damping: 40 });

  const rotateX = useTransform(mouseY, [0, 1], [10, -10]);
  const rotateY = useTransform(mouseX, [0, 1], [-10, 10]);

  useEffect(() => {
    marqueeControls.start({
      x: "-100%",
      transition: { duration: 40, ease: "linear", repeat: Infinity },
    });
  }, [marqueeControls]);

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <main className="min-h-screen text-white">
      <section
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center sm:px-8 lg:px-12"
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
              },
            },
          }}
          className="z-10 flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="animate-float relative"
            >
              <div className="absolute -inset-12 flex items-center justify-center">
                <motion.div
                  className="h-64 w-64 rounded-full border border-dashed border-amber-300/20"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <div className="absolute -inset-12 flex items-center justify-center">
                <motion.div
                  className="h-80 w-80 rounded-full border-2 border-amber-300/10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <div className="relative h-40 w-40 rounded-full bg-zinc-900/50 p-1 shadow-2xl shadow-amber-500/20 backdrop-blur-md" style={{ transform: "translateZ(40px)" }}>
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-300/20 via-transparent to-white/20 opacity-50" />
                <motion.div
                  className="absolute -inset-0.5 rounded-full border-2 border-amber-400"
                  animate={{ scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative h-full w-full">
                  <Image
                    src="/assets/profile/harshdeep.jpg"
                    alt="Harshdeep Singh"
                    fill
                    className="rounded-full object-cover"
                    priority
                    sizes="160px"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm uppercase tracking-[0.3em] text-[#D4AF37]"
          >
            Performance Marketing & Growth Strategist
          </motion.p>

          <motion.h1
            variants={itemVariants}
            onMouseEnter={() => setVariant("text")}
            onMouseLeave={() => setVariant("default")}
            className="mb-6 max-w-5xl bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-5xl font-semibold tracking-tighter text-transparent sm:text-6xl md:text-8xl"
          >
            Elevating elite travel, lifestyle, and consumer brands through
            premium performance growth.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mb-8 max-w-3xl text-lg leading-8 text-zinc-400 sm:text-xl"
          >
            I partner with ambitious founders and hospitality brands to turn
            audience intent into repeat revenue with intelligent paid campaigns,
            compelling funnels, and conversion-led brand experiences.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mb-16 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              onMouseEnter={() => setVariant("button")}
              onMouseLeave={() => setVariant("default")}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#D4AF37] px-8 py-4 text-sm font-semibold uppercase tracking-widest text-black transition-transform duration-300 ease-in-out hover:scale-105"
            >
              <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#D4AF37_50%,#E2CBFF_100%)]" />
              <span className="relative z-10">Work with me</span>
            </a>
            <a
              href="#featured-projects"
              onMouseEnter={() => setVariant("button")}
              onMouseLeave={() => setVariant("default")}
              className="group relative inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-[#D4AF37]/50 hover:bg-white/10"
            >
              Explore case studies
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mb-16 grid w-full max-w-5xl gap-4 sm:grid-cols-3"
          >
            {heroCounters.map((counter) => (
              <AnimatedCounter
                key={counter.label}
                value={counter.value}
                label={counter.label}
                suffix={counter.suffix}
              />
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="text-center">
            <p className="text-sm uppercase tracking-widest text-zinc-500">
              Trusted by leading brands in hospitality and lifestyle
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <a
            href="#about"
            aria-label="Scroll to next section"
            className="group flex flex-col items-center gap-2"
          >
            <span className="text-xs text-zinc-400 transition-colors group-hover:text-white">
              Scroll
            </span>
            <div className="relative h-7 w-4 rounded-full border border-zinc-600 transition-colors group-hover:border-white">
              <motion.div
                className="absolute left-1/2 top-1.5 h-1 w-1 -translate-x-1/2 rounded-full bg-zinc-400 transition-colors group-hover:bg-white"
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
              />
            </div>
          </a>
        </motion.div>
      </section>

      <section id="about" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12">
        <SectionDivider />
        <SectionHeading
          eyebrow="About"
          title="A deliberate approach to profitable brand growth."
          description="I help high-growth companies build performance systems that convert demand into measurable revenue while preserving a luxury brand experience."
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="group relative space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-[0_40px_120px_-80px_rgba(0,0,0,0.85)]">
            <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <p className="text-lg leading-8 text-zinc-300">
              Harshdeep Singh blends strategic insight with data-driven execution
              for brands in travel, hospitality, consumer apps, and premium
              services. Every campaign is shaped around the right audience, the
              right story, and tangible outcomes.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="group/card relative rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10">
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-transparent via-amber-500/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
                <p className="text-sm uppercase tracking-[0.32em] text-zinc-400">
                  Approach
                </p>
                <p className="mt-4 text-base leading-7 text-zinc-300">
                  Precision first, scale second. Start with clarity on revenue
                  goals, then build campaigns and journeys that accelerate them.
                </p>
              </div>
              <div className="group/card relative rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10">
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-transparent via-amber-500/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
                <p className="text-sm uppercase tracking-[0.32em] text-zinc-400">
                  Focus
                </p>
                <p className="mt-4 text-base leading-7 text-zinc-300">
                  Hospitality, lifestyle, and service-led brands that want to
                  grow without losing premium perception.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-5">
            <div className="group relative rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_80px_-72px_rgba(0,0,0,0.9)]">
              <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ transform: "translateZ(20px)" }} />
              <div className="flex items-center gap-6">
                <div className="relative h-16 w-16 flex-shrink-0 rounded-full">
                  <Image
                    src="/assets/profile/harshdeep.jpg"
                    alt="Harshdeep Singh"
                    fill
                    className="rounded-full object-cover"
                    sizes="64px"
                  />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-[#D4AF37]">
                    Fast facts
                  </p>
                </div>
              </div>
              <ul className="mt-8 space-y-4 text-zinc-300">
                <li className="flex items-start gap-3">
                  <CheckmarkIcon className="mt-1 h-4 w-4 flex-shrink-0 text-[#D4AF37]" />
                  <span className="font-semibold text-white">
                    Campaigns optimized across 8+ industries.
                  </span>{" "}
                  Premium performance, consistent brand signals, measurable
                  results.
                </li>
                <li className="flex items-start gap-3">
                  <CheckmarkIcon className="mt-1 h-4 w-4 flex-shrink-0 text-[#D4AF37]" />
                  <span className="font-semibold text-white">
                    Growth frameworks built for retention.
                  </span>{" "}
                  Repeat revenue and audience value are central to every launch.
                </li>
                <li className="flex items-start gap-3">
                  <CheckmarkIcon className="mt-1 h-4 w-4 flex-shrink-0 text-[#D4AF37]" />
                  <span className="font-semibold text-white">
                    Story-led paid activation.
                  </span>{" "}
                  Narratives that feel premium and drive high-quality traffic.
                </li>
              </ul>
            </div>
            <div className="group relative rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_80px_-72px_rgba(0,0,0,0.9)]" style={{ transform: "translateZ(20px)" }}>
              <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <p className="text-sm uppercase tracking-[0.28em] text-[#D4AF37]">
                Client profile
              </p>
              <p className="mt-6 text-base leading-7 text-zinc-300">
                Founders and marketing leaders ready to shift from vanity metrics
                to sustainable revenue growth with campaigns that support a
                premium customer experience.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="skills" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Skills"
          title="The capabilities I bring to every launch."
          description="From strategic planning to execution and optimization, these skills deliver disciplined growth for premium brands."
        />
        <div className="mt-16 space-y-10">
          {Object.entries(skills).map(([category, skillList]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-400">{category}</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {skillList.map((skill) => (
                  <motion.div key={skill.name} className="group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-amber-300/30 hover:bg-white/10" whileHover={{ y: -5, scale: 1.03 }}>
                    <skill.icon className="h-7 w-7 flex-shrink-0 text-[#D4AF37] transition-colors duration-300 group-hover:text-amber-300" />
                    <p className="text-base font-medium text-white">{skill.name}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_400px,rgba(212,175,55,0.15),transparent)]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <motion.h2
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400"
            >
              Trusted by Premium Brands
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              className="mt-4 text-lg leading-8 text-zinc-400"
            >
              Helping hospitality, lifestyle and consumer brands achieve measurable growth.
            </motion.p>
          </div>

          <div className="relative mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
            <motion.div
              className="flex gap-8"
              animate={marqueeControls}
              onHoverStart={() => marqueeControls.stop()}
              onHoverEnd={() => marqueeControls.start({ x: "-100%", transition: { duration: 40, ease: "linear", repeat: Infinity } })}
            >
              {[...trustedByLogos, ...trustedByLogos].map((logo, index) => (
                <motion.div
                  key={index}
                  className="group relative h-24 w-48 flex-shrink-0 rounded-2xl border border-white/10 bg-zinc-900/50 p-6 shadow-xl shadow-black/40 backdrop-blur-md"
                  whileHover={{ scale: 1.08, y: -8, transition: { type: 'spring', stiffness: 300, damping: 15 } }}
                >
                  <div className="absolute inset-0 rounded-2xl border border-amber-300/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={140}
                    height={40}
                    className="h-full w-full object-contain opacity-70 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-4 text-center md:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6"><p className="text-3xl font-semibold text-white">18+</p><p className="mt-1 text-sm text-zinc-400">Campaigns Delivered</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6"><p className="text-3xl font-semibold text-white">5+</p><p className="mt-1 text-sm text-zinc-400">Years Experience</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6"><p className="text-3xl font-semibold text-white">320+</p><p className="mt-1 text-sm text-zinc-400">Qualified Leads / Month</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6"><p className="text-3xl font-semibold text-white">🏆</p><p className="mt-1 text-sm text-zinc-400">Trusted by Premium Brands</p></div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(212, 175, 55, 0.05), transparent 60%)" }}
      >
        <SectionDivider />
        <SectionHeading
          eyebrow="Services"
          title="Services built for premium, measurable growth."
          description="Each engagement is tailored to strengthen the funnel, expand acquisition, and protect brand value."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <motion.div
              key={service.title}
              className="group relative rounded-3xl border border-white/10 bg-zinc-900/50 p-8 shadow-2xl shadow-black/20 backdrop-blur-lg"
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <p className="text-sm uppercase tracking-[0.28em] text-[#D4AF37]">
                {service.title}
              </p>
              <p className="mt-5 text-base leading-7 text-zinc-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="featured-projects"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12"
      >
        <SectionDivider />
        <SectionHeading
          eyebrow="Featured Projects"
          title="High-impact campaigns with measurable outcomes."
          description="Case studies from hospitality, lifestyle, and consumer brands that grew with premium performance systems."
        />
        <div className="mt-16 grid gap-12 xl:grid-cols-2" style={{ perspective: "1000px" }}>
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section id="creator-growth" className="relative scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
            >
              <p className="mb-4 inline-block rounded-full bg-amber-400/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-amber-400">
                Inspire & Influence
              </p>
              <h2 className="text-4xl font-bold tracking-tighter text-white sm:text-6xl">
                Building Premium{" "}
                <span className="bg-gradient-to-br from-amber-300 to-amber-500 bg-clip-text text-transparent">
                  Creator Brands
                </span>
              </h2>
              <p className="mt-6 text-lg leading-8 text-zinc-400">
                I partner with creators to build authority and audience engagement
                through strategic content and a premium digital presence.
              </p>
            </motion.div>
          </div>

          <div className="mx-auto mt-20 grid max-w-lg gap-x-8 gap-y-16 sm:max-w-none lg:max-w-none lg:grid-cols-2">
            {creators.map((creator, index) => (
              <CreatorCard key={creator.name} creator={creator} index={index} />
            ))}
          </div>
        </div>
      </section>


      <section id="results" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12">
        <SectionDivider />
        <SectionHeading
          eyebrow="Results & Metrics"
          title="Data-driven impact is the only metric that matters."
          description="A snapshot of the aggregate performance delivered across client campaigns, reflecting a commitment to measurable growth."
        />
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {resultsMetrics.map((metric) => (
            <AnimatedCounter
              key={metric.label}
              value={metric.value}
              label={metric.label}
              suffix={metric.suffix}
            />
          ))}
        </div>
      </section>


      <section id="experience" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12">
        <SectionDivider />
        <SectionHeading
          eyebrow="Growth Timeline"
          title="A clear progression from launch to sustainable growth."
          description="This timeline highlights the milestones that shaped the performance systems I build for premium brands."
        />
        <div className="relative mt-16">
          <div className="absolute left-1.5 top-0 h-full w-0.5 bg-gradient-to-b from-transparent via-amber-300/50 to-transparent" />
          <div className="space-y-16">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="relative pl-12"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="absolute -left-0.5 top-1 h-3 w-3 rounded-full border-2 border-[#090909] bg-[#D4AF37]" />
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
                  <p className="text-sm uppercase tracking-[0.26em] text-[#D4AF37]">
                    {item.year}
                  </p>
                  <p className="mt-3 text-base leading-7 text-zinc-300">
                    {item.milestone}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12">
        <SectionDivider />
        <SectionHeading
          eyebrow="Certifications"
          title="Verified expertise in modern marketing and analytics."
          description="These certifications support the strategic, media, and analytics work delivered for clients."
        />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {certificates.map((certificate) => (
            <motion.div
              key={certificate}
              className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-sm text-zinc-300 shadow-lg shadow-black/20 transition-colors hover:bg-white/10"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.3 }}
            >
              {certificate}
            </motion.div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12">
        <SectionDivider />
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients are saying."
          description="Feedback from founders and marketing leaders who have partnered with me to build and scale their brands."
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-8 shadow-lg shadow-black/20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-[#D4AF37]" fill="currentColor" />)}
              </div>
              <p className="mt-6 flex-grow text-base leading-7 text-zinc-300">"{testimonial.quote}"</p>
              <p className="mt-6 border-t border-white/10 pt-6 text-sm font-semibold text-white">{testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="resume" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12">
        <div className="group relative rounded-3xl border border-white/10 bg-zinc-900/50 p-12 shadow-2xl backdrop-blur-sm">
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              View My Professional Journey
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-zinc-400">
              For a detailed overview of my experience, skills, and accomplishments, download my complete resume.
            </p>
            <a
              href="/assets/resume/Harshdeep_Channa_Resume.pdf"
              download="Harshdeep_Channa_Resume.pdf"
              className="group/button relative mt-8 inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-[#D4AF37] px-8 py-4 text-sm font-semibold uppercase tracking-widest text-black transition-transform duration-300 ease-in-out hover:scale-105"
            >
              <DownloadIcon className="h-5 w-5 transition-transform duration-300 group-hover/button:-translate-y-1" />
              <span className="relative z-10">Download Resume</span>
            </a>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12"
      >
        <SectionDivider />
        <SectionHeading
          eyebrow="Contact"
          title="Ready to accelerate your next growth phase?"
          description="I’m available for strategic engagements and campaign consulting with premium brands seeking measurable revenue growth."
        />
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <motion.div
            className="group relative rounded-3xl border border-white/10 bg-white/5 p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <p className="text-base leading-8 text-zinc-300">
              Let’s build a premium growth roadmap that balances performance and
              brand equity. Share your goals, budget, and timeline and I’ll reply
              with a clear next step.
            </p>
            <div className="mt-10">
              <a href="mailto:harshdeepchanna16@gmail.com" className="group/link mt-6 inline-flex items-center gap-4 text-lg font-semibold text-white transition-colors hover:text-[#D4AF37]">
                <EmailIcon className="h-6 w-6" />
                <span>harshdeepchanna16@gmail.com</span>
              </a>
            </div>
          </motion.div>
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <a href="https://wa.me/919755994662" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-amber-300/30 hover:bg-white/10">
              <WhatsAppIcon className="h-6 w-6 text-[#D4AF37]" />
              <span className="font-medium text-white">Connect on WhatsApp</span>
            </a>
            <a href="https://www.linkedin.com/in/inharshdeepsingh/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-amber-300/30 hover:bg-white/10">
              <LinkedInIcon className="h-6 w-6 text-[#D4AF37]" />
              <span className="font-medium text-white">Connect on LinkedIn</span>
            </a>
            <a href="https://instagram.com/harshdee.p" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-amber-300/30 hover:bg-white/10">
              <InstagramIcon className="h-6 w-6 text-[#D4AF37]" />
              <span className="font-medium text-white">Follow on Instagram</span>
            </a>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">Availability</p>
              <p className="mt-1 text-sm text-zinc-400">Open to select consulting partnerships. Response within 1 business day.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-y-10 text-center lg:grid-cols-3 lg:items-center lg:text-left">
            <div>
              <p className="text-base font-semibold text-white">Harshdeep Singh</p>
              <p className="mt-2 text-sm text-zinc-400">Performance Marketing & Growth Strategist</p>
            </div>
            <nav className="flex items-center justify-center gap-8">
              {navLinks.map(link => (
                <a key={link.name} href={link.href} className="text-sm text-zinc-400 transition-colors hover:text-white">{link.name}</a>
              ))}
            </nav>
            <div className="flex items-center justify-center gap-6 lg:justify-end">
              <a href="https://www.linkedin.com/in/inharshdeepsingh/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 transition-colors hover:text-white">
                <LinkedInIcon className="h-6 w-6" />
              </a>
              <a href="https://instagram.com/harshdee.p" target="_blank" rel="noopener noreferrer" className="text-zinc-400 transition-colors hover:text-white">
                <InstagramIcon className="h-6 w-6" />
              </a>
              <a href="https://twitter.com/harshdeepsingh" target="_blank" rel="noopener noreferrer" className="text-zinc-400 transition-colors hover:text-white">
                <TwitterIcon className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-8 text-center">
            <p className="text-sm text-zinc-500">&copy; {new Date().getFullYear()} Harshdeep Singh. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
