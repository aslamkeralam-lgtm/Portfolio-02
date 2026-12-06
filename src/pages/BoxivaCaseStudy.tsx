import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SEO } from "../components/SEO";

import boxiva1 from "../Images/case 6/boxiva1.png";
import boxiva3 from "../Images/case 6/boxvia3.png";
import boxiva4 from "../Images/case 6/boxvia4.avif";

const content = {
  hero: {
    label: "Case Study · E-commerce · Freelance · 2019",
    title: "Boxiva: Taking a Luxury Gifting Brand Online",
    subtitle:
      "I designed the complete website and built a custom Shopify theme for a luxury gifting business making its first move into e-commerce.",
    liveUrl: "https://www.boxivagifting.com",
    liveNote: "The live site has evolved since my 2019 work.",
    meta: [
      { label: "Role", value: "Design and front-end development, end to end" },
      { label: "Year", value: "2019 (freelance)" },
      { label: "Platform", value: "Shopify (custom theme)" },
      { label: "Scope", value: "UX, UI, theme build, ongoing site management" },
      { label: "Team", value: "[TODO]" },
    ],
  },
  overview: {
    heading: "Project overview",
    paragraph:
      "Boxiva was already an established gifting business, but it had never sold online. I was brought in as the freelance design and front-end engineer to create its first e-commerce store: designing the whole experience and building a custom Shopify theme from it.",
    metrics: [
      { value: "1", label: "designer-engineer, end to end" },
      { value: "2019", label: "launch year" },
      { value: "2 audiences", label: "personal gifting and corporate buyers" },
      { value: "[TODO]", label: "add a result if available" },
    ],
  },
  challenge: {
    heading: "The challenge",
    cards: [
      {
        icon: "gift",
        text: "Present premium gifts online with the same care as in person",
      },
      {
        icon: "audience",
        text: "Serve two audiences: individuals buying for occasions and companies buying in bulk",
      },
      {
        icon: "hamper",
        text: "Make personalised and curated hampers easy to understand and buy",
      },
      { icon: "trust", text: "Build trust with first-time online customers" },
    ],
  },
  goals: [
    "look premium and trustworthy",
    "make gifts easy to find by recipient and occasion",
    "support corporate and bulk enquiries",
    "keep checkout simple",
    "be easy for the team to manage",
    "load fast and work well on phones",
  ],
  role: {
    heading: "My role",
    designed: [
      "research",
      "information architecture",
      "wireframes",
      "visual design",
      "prototypes",
    ],
    built: [
      "custom Shopify theme (Liquid, templates, sections)",
      "responsive front end",
      "performance and SEO groundwork",
      "ongoing site management",
    ],
  },
  ia: {
    heading: "Information architecture",
    groups: [
      {
        title: "Shop by recipient",
        items: [
          "Women",
          "Men",
          "Girlfriend",
          "Boyfriend",
          "Wife",
          "Husband",
          "Couples",
        ],
      },
      {
        title: "Shop by occasion",
        items: [
          "Birthday",
          "Anniversary",
          "Wedding return gifts",
          "Any occasion",
        ],
      },
      { title: "Shop by theme", items: ["Luxe edition"] },
      {
        title: "Corporate and account",
        items: [
          "Corporate gifting",
          "Promotional gifts",
          "Make Your Own Hamper [CONFIRM]",
          "Account [CONFIRM]",
          "Cart [CONFIRM]",
        ],
      },
    ],
  },
  visual: {
    heading: "Visual system",
    palette: [
      { name: "Primary slate", hex: "#585E71" },
      { name: "Ink", hex: "#1F2230" },
      { name: "Warm off-white", hex: "#FAF7F2" },
      { name: "Soft sand", hex: "#EFE8DD" },
      { name: "Accent gold", hex: "#B89B5E" },
      { name: "Divider", hex: "#E4DED3" },
      { name: "Text", hex: "#4A4A4A" },
    ],
  },
  experiences: [
    {
      id: "home",
      title: "Home page",
      label: "Home page · 1440x900",
      mobile: "Mobile · 390x844",
      text: "Curated entry points and hampers",
    },
    {
      id: "navigation",
      title: "Navigation",
      label: "Navigation · 1440x900",
      text: "Mega menu by recipient, occasion and theme",
    },
    {
      id: "collection",
      title: "Collection and product pages",
      label: "Collection and product pages · 1440x900",
      text: "Product cards, price, clear view product actions",
    },
    {
      id: "hamper",
      title: "Make Your Own Hamper",
      label: "Make Your Own Hamper · 1440x900",
      text: "[CONFIRM what I designed versus a Shopify app]",
    },
    {
      id: "corporate",
      title: "Corporate gifting",
      label: "Corporate gifting · 1440x900",
      text: "Bulk enquiry form and a clear path from the header",
      fields: [
        "Name",
        "Phone",
        "Email",
        "Company",
        "Budget",
        "Quantity",
        "Message",
      ],
    },
    {
      id: "trust",
      title: "Trust",
      label: "Trust · 1440x900",
      text: "Testimonials, studio visit and delivery promises",
    },
  ],
  hamperSteps: [
    "Select your box",
    "Select products",
    "Select a greeting card",
    "Personalise with a monogram or message",
  ],
  build: [
    "Designed in Figma [TODO confirm tool]",
    "Built as a custom Shopify theme with reusable sections",
    "Responsive layouts",
    "Image optimisation and lazy loading [TODO confirm]",
    "SEO groundwork (page titles, descriptions, collection structure) [TODO confirm]",
    "Managed the site end to end: products, content updates and fixes",
  ],
  outcome: [
    "Took an established business from no online presence to a complete e-commerce store",
    "Delivered design and a custom Shopify theme end to end, with ongoing management",
    "Gave personal and corporate buyers each a clear path",
    "[TODO add: online orders in the first 3 or 6 months]",
    "[TODO add: share of orders from corporate or bulk enquiries]",
    "[TODO add: conversion rate, page speed or mobile share]",
    "[TODO add: client feedback, one line]",
  ],
  reflection:
    "[TODO what I learned about designing for a first-time e-commerce business and what I would do differently]",
  next: { label: "SOBHA", route: "sobha" },
};

const navItems = [
  { id: "boxiva-hero", label: "Hero" },
  { id: "boxiva-overview", label: "Overview" },
  { id: "boxiva-challenge", label: "Challenge" },
  { id: "boxiva-goals", label: "Goals" },
  { id: "boxiva-role", label: "Role" },
  { id: "boxiva-ia", label: "IA" },
  { id: "boxiva-system", label: "Visual system" },
  { id: "boxiva-experiences", label: "Key experiences" },
  { id: "boxiva-build", label: "Build" },
  { id: "boxiva-outcome", label: "Outcome" },
  { id: "boxiva-reflection", label: "Reflection" },
];

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 text-[14px] font-light uppercase tracking-[0.08em] text-[#111111]">
    {children}
  </p>
);

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-8 inline-block pb-3 text-[28px] leading-[36px] font-semibold text-[#111111] border-b-2 border-[#B59B5A] md:text-[40px] md:leading-[48px]">
    {children}
  </h2>
);

const Reveal = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduced ? { duration: 0 } : { duration: 0.55, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Placeholder = ({
  label,
  ratio,
  onOpen,
}: {
  label: string;
  ratio: string;
  onOpen: (label: string) => void;
}) => (
  <button
    type="button"
    onClick={() => onOpen(label)}
    className="flex w-full items-center justify-center rounded-[2px] border border-dashed border-[#B59B5A] bg-[#EDEDED] px-4 text-center text-[14px] leading-[20px] text-[#4A4A4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-4"
    style={{ aspectRatio: ratio }}
    aria-label={`Open placeholder: ${label}`}
  >
    {label}
  </button>
);

const ChallengeIcon = ({ type }: { type: string }) => {
  const iconPaths: Record<string, React.ReactNode> = {
    gift: (
      <>
        <rect x="3" y="8" width="18" height="12" rx="1" />
        <path d="M12 8v12M3 12h18M12 8H8.5a2.5 2.5 0 1 1 2.5-2.5M12 8h3.5A2.5 2.5 0 1 0 13 5.5" />
      </>
    ),
    audience: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2" />
        <path d="M3 20c.5-4 2.5-6 6-6s5.5 2 6 6M15 14c3 0 5 1.5 5.5 4" />
      </>
    ),
    hamper: (
      <>
        <path d="M4 9h16l-1.5 11h-13L4 9zM8 9c0-3 2-5 4-5s4 2 4 5M8 13v4M12 13v4M16 13v4" />
      </>
    ),
    trust: (
      <>
        <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z" />
        <path d="M8 12l2.5 2.5L16 9" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      {iconPaths[type]}
    </svg>
  );
};

export default function BoxivaCaseStudy() {
  const reduced = useReducedMotion();
  const [activeSection, setActiveSection] = useState("boxiva-hero");
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = content.hero.title;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) => entry.isIntersecting && setActiveSection(entry.target.id),
        ),
      { rootMargin: "-100px 0px -55% 0px", threshold: 0.15 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const close = (event: KeyboardEvent) =>
      event.key === "Escape" && setLightbox(null);
    document.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const scrollTo = (id: string) =>
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  const navigate = (path: string) => {
    window.history.pushState(null, "", `/${path}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] font-[Inter,sans-serif] text-[#4A4A4A]">
      <SEO
        title="Boxiva Luxury Gifting Website Case Study | Aslam K"
        description="UX and interface design for Boxiva's luxury gifting platform, spanning discovery, navigation, hampers and corporate gifting journeys."
        path="/boxiva"
      />
      <nav
        aria-label="Boxiva case study sections"
        className="hidden xl:block fixed left-4 top-32 z-40 w-44"
      >
        <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.18em] text-[#111111]">
          Sections
        </p>
        <div className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-current={activeSection === item.id ? "page" : undefined}
              className={`block w-full border-l py-2 pl-3 text-left text-[13px] transition-colors ${activeSection === item.id ? "border-[#B59B5A] font-semibold text-[#111111]" : "border-[#EDEDED] text-[#4A4A4A] hover:text-[#111111]"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <nav
        aria-label="Boxiva case study sections"
        className="sticky top-16 z-40 overflow-x-auto border-y border-[#EDEDED] bg-white xl:hidden"
      >
        <div className="flex min-w-max gap-2 px-4 py-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-current={activeSection === item.id ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-[12px] uppercase tracking-[0.06em] ${activeSection === item.id ? "bg-[#111111] text-white" : "text-[#4A4A4A]"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <motion.header
          id="boxiva-hero"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.55 }}
          className="mb-16 scroll-mt-24 md:mb-[120px]"
        >
          <p className="mb-5 text-[14px] font-light uppercase tracking-[0.08em] text-[#111111]">
            {content.hero.label}
          </p>
          <h1 className="mb-6 max-w-5xl text-[36px] leading-[44px] font-semibold text-[#111111] md:text-[56px] md:leading-[64px]">
            {content.hero.title}
          </h1>
          <p className="mb-8 max-w-3xl text-[18px] leading-[30px]">
            {content.hero.subtitle}
          </p>
          <a
            href={content.hero.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit the Boxiva live website in a new tab"
            className="inline-flex min-h-11 items-center border border-[#111111] px-5 text-[14px] font-semibold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-4"
          >
            Visit live site
          </a>
          <p className="mt-3 text-[14px] leading-[20px] text-[#4A4A4A]">
            {content.hero.liveNote}
          </p>
          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[#EDEDED] pt-6 sm:grid-cols-2 lg:grid-cols-5">
            {content.hero.meta.map((item) => (
              <div key={item.label}>
                <dt className="mb-1.5 text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]">
                  {item.label}
                </dt>
                <dd className="text-[14px] leading-[20px] text-[#111111]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <img
              src={boxiva1}
              alt="Boxiva website homepage"
              className="w-full rounded-[2px] border border-[#EDEDED]"
            />
          </div>
        </motion.header>

        <section
          id="boxiva-overview"
          className="mb-16 scroll-mt-24 md:mb-[120px]"
        >
          <SectionLabel>Overview</SectionLabel>
          <SectionHeading>{content.overview.heading}</SectionHeading>
          <p className="mb-10 max-w-4xl text-[18px] leading-[30px]">
            {content.overview.paragraph}
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.overview.metrics.map((metric, index) => (
              <Reveal
                key={metric.label}
                delay={index * 0.06}
                className="min-h-40 border border-[#EDEDED] border-t-2 border-t-[#B59B5A] bg-white p-10"
              >
                <p className="mb-3 text-[28px] leading-[36px] font-semibold text-[#111111] md:text-[40px] md:leading-[48px]">
                  {metric.value}
                </p>
                <p className="text-[14px] leading-[20px]">{metric.label}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="boxiva-challenge"
          className="mb-16 scroll-mt-24 md:mb-[120px]"
        >
          <SectionLabel>The challenge</SectionLabel>
          <SectionHeading>{content.challenge.heading}</SectionHeading>
          <div className="grid grid-cols-1 gap-px border border-[#EDEDED] bg-[#EDEDED] md:grid-cols-2">
            {content.challenge.cards.map((card, index) => (
              <Reveal
                key={card.text}
                delay={index * 0.08}
                className="min-h-52 bg-white p-6 md:p-10"
              >
                <div className="mb-6 text-[#B59B5A]">
                  <ChallengeIcon type={card.icon} />
                </div>
                <p className="text-[16px] leading-[26px] text-[#111111]">
                  {card.text}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="boxiva-goals" className="mb-16 scroll-mt-24 md:mb-[120px]">
          <SectionLabel>Goals</SectionLabel>
          <SectionHeading>What success looked like</SectionHeading>
          <div className="grid grid-cols-1 gap-px border border-[#EDEDED] bg-[#EDEDED] sm:grid-cols-2 lg:grid-cols-3">
            {content.goals.map((goal, index) => (
              <Reveal
                key={goal}
                delay={index * 0.05}
                className="min-h-32 border-t-2 border-t-[#B59B5A] bg-white p-10"
              >
                <p className="text-[16px] leading-[26px] text-[#111111]">
                  {goal}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="boxiva-role" className="mb-16 scroll-mt-24 md:mb-[120px]">
          <SectionLabel>My role</SectionLabel>
          <SectionHeading>{content.role.heading}</SectionHeading>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              { title: "Designed", items: content.role.designed },
              { title: "Built", items: content.role.built },
            ].map((group) => (
              <Reveal
                key={group.title}
                className="border border-[#EDEDED] bg-white p-6 md:p-10"
              >
                <h3 className="mb-6 text-[22px] leading-[30px] font-semibold text-[#111111] md:text-[28px] md:leading-[36px]">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[16px] leading-[26px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#B59B5A]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="boxiva-system"
          className="mb-16 scroll-mt-24 md:mb-[120px]"
        >
          <SectionLabel>Visual system</SectionLabel>
          <SectionHeading>{content.visual.heading}</SectionHeading>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal>
              <img
                src={boxiva3}
                alt="Boxiva website homepage"
                className="w-full rounded-[2px] border border-[#EDEDED]"
              />
            </Reveal>
            <Reveal delay={0.06}>
              <img
                src={boxiva4}
                alt="Boxiva website homepage"
                className="w-full rounded-[2px] border border-[#EDEDED]"
              />
            </Reveal>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {content.visual.palette.map((swatch) => (
              <div
                key={swatch.hex}
                className="border border-[#EDEDED] bg-white p-3"
              >
                <div
                  className="mb-3 h-16 rounded-[2px] border border-[#EDEDED]"
                  style={{ background: swatch.hex }}
                />
                <p className="text-[12px] leading-[18px] font-semibold text-[#111111]">
                  {swatch.name}
                </p>
                <p className="text-[12px] leading-[18px]">{swatch.hex}</p>
              </div>
            ))}
          </div>
          <Reveal className="mt-8 border border-[#EDEDED] bg-white p-6 md:p-10">
            <p className="mb-3 text-[28px] leading-[36px] font-semibold text-[#111111] md:text-[40px] md:leading-[48px]">
              Refined headings
            </p>
            <p className="text-[16px] leading-[26px]">
              Body and UI typography for clear, warm digital communication.
            </p>
            <p className="mt-5 text-[14px] leading-[20px]">
              Soft, warm, product-first photography on neutral backgrounds.
            </p>
          </Reveal>
        </section>

        <section id="boxiva-build" className="mb-16 scroll-mt-24 md:mb-[120px]">
          <SectionLabel>Build and handoff</SectionLabel>
          <SectionHeading>Built for the team</SectionHeading>
          <div className="border border-[#EDEDED] bg-white p-6 md:p-10">
            <ul className="space-y-3">
              {content.build.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[16px] leading-[26px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#B59B5A]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="boxiva-outcome"
          className="mb-16 scroll-mt-24 md:mb-[120px]"
        >
          <SectionLabel>Outcome</SectionLabel>
          <SectionHeading>What changed</SectionHeading>
          <div className="grid grid-cols-1 gap-px border border-[#EDEDED] bg-[#EDEDED] md:grid-cols-2">
            {content.outcome.map((item, index) => (
              <Reveal
                key={item}
                delay={index * 0.04}
                className="bg-white p-6 md:p-10"
              >
                <p className="border-l-2 border-[#B59B5A] pl-4 text-[16px] leading-[26px] text-[#111111]">
                  {item}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="boxiva-reflection"
          className="mb-16 scroll-mt-24 md:mb-[120px]"
        >
          <SectionLabel>Reflection</SectionLabel>
          <SectionHeading>What I learned</SectionHeading>
          <Reveal className="max-w-4xl border-l-2 border-[#B59B5A] pl-6">
            <p className="text-[18px] leading-[30px]">{content.reflection}</p>
          </Reveal>
        </section>

        <footer className="border-t border-[#EDEDED] pt-10 pb-4">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <button
              type="button"
              onClick={() => navigate(content.next.route)}
              aria-label={`View the ${content.next.label} case study`}
              className="group text-left"
            >
              <p className="mb-3 text-[14px] leading-[20px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]">
                Next case study
              </p>
              <span className="text-[28px] leading-[36px] font-semibold text-[#111111] md:text-[40px] md:leading-[48px]">
                {content.next.label} <span aria-hidden="true">→</span>
              </span>
            </button>
            <a
              href="/resume"
              aria-label="View the contact and resume page"
              className="inline-flex min-h-11 items-center border border-[#111111] px-5 text-[14px] font-semibold text-[#111111] hover:bg-[#111111] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-4"
            >
              Contact
            </a>
          </div>
        </footer>
      </main>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox} lightbox`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-[#111111] focus:outline-none"
            aria-label="Close lightbox"
          >
            ×
          </button>
          <figure
            className="flex max-h-[82vh] max-w-6xl items-center justify-center border border-dashed border-[#B59B5A] bg-[#EDEDED] px-10 py-20 text-[14px] text-[#4A4A4A]"
            onClick={(event) => event.stopPropagation()}
          >
            {lightbox}
          </figure>
        </div>
      )}
    </div>
  );
}
