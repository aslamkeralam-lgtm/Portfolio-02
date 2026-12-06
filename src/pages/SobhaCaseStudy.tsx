import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SEO } from "../components/SEO";
import SobhaHero from "../Images/case 5/SOBHAhero.png";
import SobhaFinal1 from "../Images/case 5/SOBHA3.png";
import SobhaFinal2 from "../Images/case 5/SOBHA4.png";
const content = {
  hero: {
    label: "Case Study · Real Estate · Corporate Website",
    title: "SOBHA Limited",
    subtitle:
      "Redesigning and building the corporate website of one of India's leading luxury real estate developers.",
    meta: {
      role: "Sole UX designer, UI designer and front-end developer on the website",
      stack: "Figma, WordPress (custom theme)",
      timeline: "[TODO]",
      team: "sole designer and developer on the website",
      platform: "responsive web",
    },
  },
  overview: {
    paragraph:
      "SOBHA is a real estate developer with residential projects across many Indian cities. I led the complete revamp of its corporate website, from UX and visual design to a custom WordPress build, and the new site became the main source of leads.",
    metrics: [
      {
        value: "100%+",
        label: "traffic growth [TODO measurement period and source]",
      },
      { value: "1", label: "designer-developer owning end to end" },
      { value: "All leads", label: "generated through the website" },
      { value: "Multiple", label: "new campaigns launched" },
    ],
  },
  problem: {
    intro:
      "SOBHA's existing website had been built years earlier and had not kept up with the brand or its audience. It looked dated, worked poorly on phones, was hard to manage and gave marketing little to build campaigns on.",
    cards: [
      {
        icon: "responsive",
        title: "Not responsive",
        text: "The site did not adapt to phones and tablets, so a large share of visitors had a broken experience.",
      },
      {
        icon: "brand",
        title: "Dated, off-brand design",
        text: "The visual design looked old and did not reflect SOBHA's premium positioning.",
      },
      {
        icon: "navigation",
        title: "Weak navigation",
        text: "Visitors struggled to find projects, and there was no clear path from city to project.",
      },
      {
        icon: "performance",
        title: "Slow performance",
        text: "Heavy, outdated pages made the site slow to load.",
      },
      {
        icon: "seo",
        title: "No SEO foundation",
        text: "The site was hard for search engines to understand, so organic discovery was limited.",
      },
      {
        icon: "manage",
        title: "Hard to manage",
        text: "Content updates were difficult for the team, which slowed campaigns and new launches.",
      },
    ],
    impact:
      "The result: few campaigns could run through the website, and it was not a dependable source of leads.",
    closing:
      "Rebuild the site as a modern, responsive and easy-to-manage platform that could carry campaigns and generate leads.",
  },
  goals: [
    "A premium, modern brand experience",
    "A website that works on every device",
    "Projects that are easy to find by city",
    "A strong foundation for campaigns and lead generation",
    "A system the team can manage easily",
    "Strong SEO and performance foundations",
  ],
  role: {
    intro:
      "The brand team supplied the new logo and brand direction. I owned website UX, Figma design, and the custom WordPress theme and templates.",
    designed: [
      "Research",
      "Information architecture",
      "Wireframes",
      "Visual design",
      "Figma prototypes",
    ],
    built: [
      "Custom WordPress theme",
      "Page templates",
      "Responsive front end",
      "Performance and SEO groundwork",
    ],
  },
  ia: {
    intro:
      "The site is organised around how people look for a home and how they learn about the company: offering first, then city, then project. A slide-in drawer holds the full navigation with a second-level flyout, so a buyer can reach a city page in two clicks. Secondary pages sit in a grey block, and the footer repeats key paths so every important page is reachable from anywhere.",
    drawer: {
      primary: [
        {
          label: "Who We Are",
          children: [
            {
              label: "Philosophy",
              children: [
                { label: "Passion At Work" },
                { label: "The SOBHA Way" },
                { label: "Vision & Mission" },
              ],
            },
            {
              label: "Leadership",
              children: [
                { label: "About Our Founder" },
                { label: "Chairman's Message" },
                { label: "Board Of Directors" },
                { label: "Leadership Team" },
              ],
            },
            {
              label: "Showcase",
              children: [
                { label: "The SOBHA Journey" },
                { label: "SOBHA Museum" },
                { label: "Awards & Honours" },
              ],
            },
          ],
        },
        {
          label: "What We Do",
          children: [
            {
              label: "Residential",
              confirm: true,
              children: [
                { label: "Bengaluru" },
                { label: "Chennai" },
                { label: "Coimbatore" },
                { label: "Gift City Gandhinagar" },
                { label: "Greater Noida" },
                { label: "Gurugram" },
                { label: "Hyderabad" },
                { label: "Kochi" },
                { label: "Kozhikode" },
                { label: "Mumbai" },
                { label: "Mysuru" },
                { label: "Pune" },
                { label: "Thiruvananthapuram" },
                { label: "Thrissur" },
              ],
            },
            { label: "Commercial", confirm: true },
            { label: "Contracting", confirm: true },
            { label: "Manufacturing", confirm: true },
          ],
        },
        { label: "Contact Us" },
        { label: "Real Estate Library" },
      ],
      secondary: [
        { label: "Careers" },
        { label: "Media Centre" },
        { label: "Sustainability" },
        { label: "Investor Relations" },
        { label: "SOBHA Privilege" },
      ],
    },
    pageLevel: [
      {
        label: "Media Centre",
        children: [
          { label: "Press Coverage" },
          { label: "Press Releases" },
          { label: "Press Kit" },
        ],
      },
      {
        label: "Investor Relations",
        children: [
          { label: "Financial Results" },
          { label: "Annual Report" },
          { label: "Shareholding Pattern" },
          { label: "Credit Ratings" },
          { label: "Regulatory Disclosures" },
          { label: "Unclaimed Dividends" },
          { label: "Investor Contacts" },
        ],
      },
      {
        label: "Contact Us",
        generic: true,
        children: [
          { label: "Enquiry Form" },
          { label: "Corporate Office" },
          { label: "Customer Care" },
          { label: "Our Locations" },
        ],
      },
      {
        label: "Real Estate Library",
        generic: true,
        children: [
          { label: "Articles" },
          { label: "Buying Guides" },
          { label: "Market Insights" },
          { label: "FAQs" },
        ],
      },
      {
        label: "Careers",
        generic: true,
        children: [
          { label: "Why SOBHA" },
          { label: "Life at SOBHA" },
          { label: "Open Positions" },
          { label: "Campus Hiring" },
        ],
      },
      {
        label: "Sustainability",
        generic: true,
        children: [
          { label: "Our Approach" },
          { label: "Environment" },
          { label: "Social Responsibility" },
          { label: "Governance" },
          { label: "Reports" },
        ],
      },
      {
        label: "SOBHA Privilege",
        generic: true,
        children: [
          { label: "About the Programme" },
          { label: "Member Benefits" },
          { label: "How to Join" },
          { label: "FAQs" },
        ],
      },
    ],
    cityHierarchy: {
      label: "Home",
      children: [
        {
          label: "What We Do",
          children: [
            {
              label: "Residential",
              children: [
                {
                  label: "City page",
                  confirm: true,
                  children: [{ label: "Project page" }],
                },
              ],
            },
          ],
        },
      ],
    },
    footer: {
      cities: [
        "Bengaluru",
        "Chennai",
        "Coimbatore",
        "Gift City Gandhinagar",
        "Greater Noida",
        "Gurugram",
        "Hyderabad",
        "Kochi",
        "Kozhikode",
        "Mumbai",
        "Mysuru",
        "Pune",
        "Thiruvananthapuram",
        "Thrissur",
      ],
      useful: [
        { label: "Real Estate Library", generic: true },
        { label: "Careers", generic: true },
        { label: "Media Centre" },
        { label: "Sustainability", generic: true },
        { label: "Investor Relations" },
        {
          label: "SOBHA Prosper for Channel Partners",
          generic: true,
          children: [
            { label: "Partner Benefits" },
            { label: "Registration" },
            { label: "Resources" },
          ],
        },
        { label: "SOBHA Privilege", generic: true },
        { label: "Contact Us", generic: true },
      ],
      policies: [
        "Terms of Use",
        "Privacy Policy",
        "Disclaimer",
        "RERA Disclaimer",
        "Sitemap",
      ],
    },
    decisions: [
      "Group by user intent: company, offering, city, project",
      "Keep the main menu short; move secondary pages into a grey block",
      "Use gold headings in the flyout to group related pages",
      "Surface cities inside the menu so buyers reach a city page in two clicks",
      "Use a dark flyout to separate the second level from the main menu",
      "Repeat essential links in the footer",
      "Provide an HTML sitemap for SEO and users",
    ],
    navigationExperience: {
      label: "Navigation experience",
      heading: "Two clicks from the menu to any city",
      paragraph:
        "The navigation is organised around how people look for a home. A slide-in drawer holds everything, and a second-level flyout takes buyers straight to a city page.",
      steps: [
        {
          title: "Drawer",
          text: "Who We Are, What We Do, Contact Us, Real Estate Library",
        },
        {
          title: "Flyout",
          text: "Gold group headings with links beneath, such as Philosophy, Leadership, Showcase and Residential",
        },
        {
          title: "City page",
          text: "Landing page for each city's campaigns and projects",
        },
      ],
      patterns: [
        {
          icon: "drawer",
          title: "Slide-in drawer",
          text: "Full navigation without leaving the page, with primary links on white and secondary pages in a grey block.",
        },
        {
          icon: "flyout",
          title: "Second-level flyout",
          text: "A dark panel groups related pages under gold headings, keeping the main menu short.",
        },
        {
          icon: "city",
          title: "City-first access",
          text: "Residential opens straight to the list of cities, so buyers reach their city in two clicks.",
        },
        {
          icon: "footer",
          title: "Always reachable",
          text: "The footer repeats cities, useful links and policies on every page.",
        },
        {
          icon: "keyboard",
          title: "Keyboard friendly",
          text: "Menu items have clear focus states and descriptive labels.",
        },
        {
          icon: "mobile",
          title: "Mobile ready",
          text: "The drawer adapts to small screens with a single-column list.",
        },
      ],
    },
  },
};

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

const BodyText = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <p className={`mb-4 text-[16px] leading-[26px] text-[#4A4A4A] ${className}`}>
    {children}
  </p>
);

const NavigationPatternIcon = ({ icon }: { icon: string }) => {
  const paths = {
    drawer: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="M8 4v16M11 8h7M11 12h7M11 16h5" />
      </>
    ),
    flyout: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="M8 5v14M11 9h7M11 13h5M11 16h7" />
      </>
    ),
    city: (
      <>
        <path d="M4 20V9l8-5 8 5v11M8 20v-7h8v7M12 9v4" />
      </>
    ),
    footer: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="M3 16h18M7 20v-4M17 20v-4" />
      </>
    ),
    keyboard: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="1" />
        <path d="M7 10h1M11 10h1M15 10h1M17 10h1M7 14h1M11 14h6M17 14h1" />
      </>
    ),
    mobile: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M10 7h4M10 17h4" />
      </>
    ),
  } as const;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-[#B59B5A]"
    >
      {paths[icon as keyof typeof paths]}
    </svg>
  );
};

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="mb-6 space-y-3 pl-1">
    {items.map((item) => (
      <li
        key={item}
        className="flex gap-3 text-[16px] leading-[26px] text-[#4A4A4A]"
      >
        <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#B59B5A]" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Placeholder = ({
  label,
  alt,
  ratio = "16/9",
  onClick,
}: {
  label: string;
  alt: string;
  ratio?: string;
  onClick?: () => void;
}) => {
  const content = (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(event) => {
        if (onClick && (event.key === "Enter" || event.key === " ")) onClick();
      }}
      className="flex w-full items-center justify-center border border-dashed border-[#B59B5A] bg-[#EDEDED] text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A] focus:outline-none focus:ring-2 focus:ring-[#111111]"
      style={{ aspectRatio: ratio }}
      aria-label={onClick ? `Open ${label} in lightbox` : alt}
    >
      {label}
    </div>
  );

  return onClick ? (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -3 }}
      className="block w-full text-left"
    >
      {content}
    </motion.button>
  ) : (
    content
  );
};

type IaNode = {
  label: string;
  children?: IaNode[];
  generic?: boolean;
  confirm?: boolean;
};

const SitemapNode = ({
  node,
  compact = false,
}: {
  node: IaNode;
  compact?: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const hasChildren = Boolean(node.children?.length);

  return (
    <li className="min-w-0">
      {hasChildren ? (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className={`flex w-full items-center justify-between gap-2 text-left ${node.generic ? "border border-dashed border-[#B59B5A]" : "border border-[#EDEDED]"} bg-white px-3 py-2 text-[12px] leading-[18px] font-medium text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#B59B5A] md:px-4`}
        >
          <span>
            {node.label}
            {node.confirm && (
              <span className="ml-2 text-[10px] font-semibold text-[#9A7D3D]">
                [CONFIRM]
              </span>
            )}
            {node.generic && (
              <span className="ml-2 text-[10px] font-semibold text-[#9A7D3D]">
                Illustrative
              </span>
            )}
          </span>
          <span aria-hidden="true" className="text-[#9A7D3D]">
            {open ? "−" : "+"}
          </span>
        </button>
      ) : (
        <div
          className={`border px-3 py-2 text-[12px] leading-[18px] text-[#111111] md:px-4 ${node.generic ? "border-dashed border-[#B59B5A]" : "border-[#EDEDED]"} bg-white`}
        >
          {node.label}
          {node.confirm && (
            <span className="ml-2 text-[10px] font-semibold text-[#9A7D3D]">
              [CONFIRM]
            </span>
          )}
          {node.generic && (
            <span className="ml-2 text-[10px] font-semibold text-[#9A7D3D]">
              Illustrative
            </span>
          )}
        </div>
      )}

      {hasChildren && open && (
        <ul className={`mt-2 space-y-2 ${compact ? "pl-3" : "pl-3 md:pl-4"}`}>
          {node.children!.map((child) => (
            <SitemapNode key={child.label} node={child} compact={compact} />
          ))}
        </ul>
      )}
    </li>
  );
};

const SitemapDiagram = () => {
  const ia = content.ia;
  const mainLinks: IaNode[] = [
    ...ia.drawer.primary,
    ...ia.drawer.secondary,
  ] as IaNode[];
  const residential = ia.drawer.primary
    .find((item) => item.label === "What We Do")
    ?.children?.find((item) => item.label === "Residential") as
    | IaNode
    | undefined;

  return (
    <div className="my-10 border border-[#EDEDED] bg-[#F7F8FC] p-5 md:p-8">
      <div className="mb-8 flex justify-center border-b border-[#EDEDED] pb-6">
        <div className="border border-[#B59B5A] bg-white px-5 py-3 text-center text-[14px] font-light uppercase tracking-[0.08em] text-[#111111]">
          Home / SOBHA Limited
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {mainLinks.map((node) => (
          <SitemapNode key={node.label} node={node} />
        ))}
      </div>

      <div className="my-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="border border-[#111111] bg-[#111111] p-4 md:p-5">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#B59B5A]">
            Who We Are · Flyout
          </p>
          <ul className="space-y-2">
            {(
              ia.drawer.primary.find((item) => item.label === "Who We Are")
                ?.children as IaNode[] | undefined
            )?.map((group) => (
              <SitemapNode key={group.label} node={group} />
            ))}
          </ul>
        </div>
        <div className="border border-[#111111] bg-[#111111] p-4 md:p-5">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#B59B5A]">
            What We Do · Flyout
          </p>
          <ul className="space-y-2">
            {(
              ia.drawer.primary.find((item) => item.label === "What We Do")
                ?.children as IaNode[] | undefined
            )?.map((group) => (
              <SitemapNode key={group.label} node={group} />
            ))}
          </ul>
        </div>
      </div>

      {residential && (
        <div className="mb-8 border border-[#B59B5A] bg-white p-4 md:p-5">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#9A7D3D]">
            City layer · Residential
          </p>
          <SitemapNode node={residential} compact />
        </div>
      )}

      <div className="mb-8">
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#111111]">
          Page-level content
        </p>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ia.pageLevel.map((page) => (
            <SitemapNode key={page.label} node={page as IaNode} />
          ))}
        </ul>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="border border-[#EDEDED] bg-white p-4">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#111111]">
            City pages
          </p>
          <ul className="grid grid-cols-2 gap-2">
            {ia.footer.cities.map((city) => (
              <li
                key={city}
                className="border border-[#EDEDED] px-3 py-2 text-[12px] text-[#4A4A4A]"
              >
                {city}
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-[#EDEDED] bg-white p-4">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#111111]">
            Project pages
          </p>
          <div className="border border-[#B59B5A] px-3 py-3 text-[12px] text-[#111111]">
            City page <span aria-hidden="true">→</span> Project page
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#EDEDED] pt-4 text-[12px] text-[#4A4A4A]">
        <span>Illustrative: sub-pages not confirmed</span>
        <span>[CONFIRM]: flyout grouping needs confirmation</span>
      </div>
    </div>
  );
};

const ProblemIcon = ({ type }: { type: string }) => {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (type === "responsive") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="12" rx="1" />
        <path d="M8 21h8M12 17v4" />
        <rect x="8" y="8" width="8" height="6" rx="1" />
      </svg>
    );
  }
  if (type === "brand") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4v16M4 12h16" />
      </svg>
    );
  }
  if (type === "navigation") {
    return (
      <svg {...common}>
        <path d="M4 7h16M4 12h10M4 17h16" />
        <path d="m17 10 3 2-3 2" />
      </svg>
    );
  }
  if (type === "performance") {
    return (
      <svg {...common}>
        <path d="M12 3a9 9 0 1 0 9 9" />
        <path d="m12 12 5-5M12 7V3M17 7h3v3" />
      </svg>
    );
  }
  if (type === "seo") {
    return (
      <svg {...common}>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15 15 5 5M7 10h7M10.5 6.5v7" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="4" y="5" width="16" height="14" rx="1" />
      <path d="M4 9h16M8 13h3M8 16h7" />
    </svg>
  );
};

export default function SobhaCaseStudy() {
  const shouldReduceMotion = useReducedMotion();
  const [lightbox, setLightbox] = useState<{
    label: string;
    alt: string;
    src?: string;
  } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) =>
      event.key === "Escape" && setLightbox(null);
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const navigateNext = () => {
    window.history.pushState(null, "", "/raydius");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] font-[Inter,sans-serif] text-[#4A4A4A]">
      <SEO
        title="SOBHA Real Estate Website Case Study | Aslam K"
        description="UX and design system work for SOBHA's real estate website, improving navigation, responsiveness, performance and large-scale content management."
        path="/sobha"
      />

      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-16 md:mb-24"
        >
          <p className="mb-5 text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]">
            {content.hero.label}
          </p>
          <h1 className="mb-6 font-[Cormorant_Garamond,serif] text-[36px] leading-[44px] font-semibold text-[#111111] md:text-[56px] md:leading-[64px]">
            {content.hero.title}
          </h1>
          <p className="mb-12 max-w-3xl text-[18px] leading-[30px] text-[#4A4A4A]">
            {content.hero.subtitle}
          </p>
          <div className="grid grid-cols-1 gap-6 border-t border-[#EDEDED] pt-6 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <p className="mb-1.5 text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]">
                Role
              </p>
              <p className="text-[14px] leading-[20px] text-[#111111]">
                {content.hero.meta.role}
              </p>
            </div>
            <div>
              <p className="mb-1.5 text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]">
                Platform
              </p>
              <p className="text-[14px] leading-[20px] text-[#111111]">
                {content.hero.meta.platform}
              </p>
            </div>
            <div>
              <p className="mb-1.5 text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]">
                Stack
              </p>
              <p className="text-[14px] leading-[20px] text-[#111111]">
                {content.hero.meta.stack}
              </p>
            </div>
            <div>
              <p className="mb-1.5 text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]">
                Timeline
              </p>
              <p className="text-[14px] leading-[20px] text-[#111111]">
                {content.hero.meta.timeline}
              </p>
            </div>
            <div>
              <p className="mb-1.5 text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]">
                Team
              </p>
              <p className="text-[14px] leading-[20px] text-[#111111]">
                {content.hero.meta.team}
              </p>
            </div>
          </div>
        </motion.header>

        <div className="mb-16 md:mb-[120px]">
          <img src={SobhaHero} alt="SOBHA website homepage placeholder" />
        </div>

        <section className="mb-16 md:mb-[120px]">
          <SectionLabel>Overview</SectionLabel>
          <SectionHeading>Project overview</SectionHeading>
          <p className="mb-10 max-w-4xl text-[18px] leading-[30px] text-[#4A4A4A]">
            {content.overview.paragraph}
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.overview.metrics.map((metric) => (
              <motion.div
                key={metric.label}
                whileHover={{ y: -3 }}
                className="min-h-40 border border-[#EDEDED] bg-white p-10"
              >
                <p className="mb-3 font-[Cormorant_Garamond,serif] text-[28px] leading-[36px] font-semibold text-[#111111] md:text-[40px] md:leading-[48px]">
                  {metric.value}
                </p>
                <p className="text-[14px] leading-[20px] text-[#4A4A4A]">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-16 md:mb-[120px]">
          <SectionLabel>The problem</SectionLabel>
          <SectionHeading>What needed to change</SectionHeading>
          <BodyText className="mb-10 max-w-4xl text-[18px] leading-[30px]">
            {content.problem.intro}
          </BodyText>

          <div className="grid grid-cols-1 gap-px border border-[#EDEDED] bg-[#EDEDED] md:grid-cols-2">
            {content.problem.cards.map((card, index) => (
              <motion.article
                key={card.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.55, delay: index * 0.08 }
                }
                className="relative min-h-52 bg-white p-10 before:absolute before:left-0 before:right-0 before:top-0 before:h-px before:bg-[#B59B5A]"
              >
                <div className="mb-6 text-[#B59B5A]" aria-hidden="true">
                  <ProblemIcon type={card.icon} />
                </div>
                <h3 className="mb-2 text-[16px] leading-[24px] font-semibold text-[#111111]">
                  {card.title}
                </h3>
                <p className="text-[14px] leading-[22px] text-[#4A4A4A]">
                  {card.text}
                </p>
              </motion.article>
            ))}
          </div>

          <div className="mt-8 border-l-2 border-[#B59B5A] bg-black px-6 py-8 text-white md:px-10 md:py-10">
            <p className="text-[18px] leading-[30px] font-medium">
              {content.problem.impact}
            </p>
          </div>

          <div className="mt-8 max-w-4xl">
            <p className="mb-2 text-[14px] font-light uppercase tracking-[0.08em] text-[#111111]">
              So the goal was clear
            </p>
            <p className="text-[18px] leading-[30px] text-[#4A4A4A]">
              {content.problem.closing}
            </p>
          </div>
        </section>

        <section className="mb-16 md:mb-[120px]">
          <SectionLabel>Goals</SectionLabel>
          <SectionHeading>What success looked like</SectionHeading>
          <div className="grid grid-cols-1 gap-px border border-[#EDEDED] bg-[#EDEDED] sm:grid-cols-2 lg:grid-cols-3">
            {content.goals.map((goal) => (
              <div key={goal} className="min-h-32 bg-white p-10">
                <p className="border-l-2 border-[#B59B5A] pl-4 text-[16px] leading-[26px] text-[#111111]">
                  {goal}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16 md:mb-[120px]">
          <SectionLabel>My role</SectionLabel>
          <SectionHeading>Designed and built end to end</SectionHeading>
          <BodyText className="mb-10 max-w-4xl text-[18px] leading-[30px]">
            {content.role.intro}
          </BodyText>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="border border-[#EDEDED] bg-white p-6 md:p-10">
              <h3 className="mb-6 text-[22px] leading-[30px] font-semibold text-[#111111] md:text-[28px] md:leading-[36px]">
                Designed
              </h3>
              <BulletList items={content.role.designed} />
            </div>
            <div className="border border-[#EDEDED] bg-white p-6 md:p-10">
              <h3 className="mb-6 text-[22px] leading-[30px] font-semibold text-[#111111] md:text-[28px] md:leading-[36px]">
                Built
              </h3>
              <BulletList items={content.role.built} />
            </div>
          </div>
        </section>

        <section className="mb-16 md:mb-[120px]">
          <SectionLabel>Information architecture</SectionLabel>
          <SectionHeading>Navigation built around intent</SectionHeading>
          <BodyText className="mb-8 max-w-4xl text-[18px] leading-[30px]">
            {content.ia.intro}
          </BodyText>

          <nav
            aria-label="Information architecture section navigation"
            className="mb-10 flex flex-wrap gap-x-6 gap-y-3 border-y border-[#EDEDED] py-4"
          >
            <a
              href="#sobha-sitemap"
              className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#111111] hover:text-[#9A7D3D]"
            >
              Sitemap
            </a>
            <a
              href="#sobha-navigation-patterns"
              className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#111111] hover:text-[#9A7D3D]"
            >
              Navigation patterns
            </a>
            <a
              href="#sobha-page-level"
              className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#111111] hover:text-[#9A7D3D]"
            >
              Page-level content
            </a>
            <a
              href="#sobha-ia-decisions"
              className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#111111] hover:text-[#9A7D3D]"
            >
              IA decisions
            </a>
          </nav>

          <div id="sobha-sitemap">
            <SitemapDiagram />
          </div>

          <div id="sobha-navigation-patterns" className="mb-16 scroll-mt-8">
            <SectionLabel>{content.ia.navigationExperience.label}</SectionLabel>
            <h2 className="mb-6 max-w-4xl text-[28px] leading-[36px] font-semibold text-[#111111] md:text-[40px] md:leading-[48px]">
              {content.ia.navigationExperience.heading}
            </h2>
            <p className="mb-10 max-w-4xl text-[18px] leading-[30px] text-[#4A4A4A]">
              {content.ia.navigationExperience.paragraph}
            </p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.55, delay: 0.05 }
              }
              className="mb-10 bg-[#F7F8FC] p-4 md:p-6"
            >
              <ol
                className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-12"
                aria-label="Drawer navigation flow"
              >
                {content.ia.navigationExperience.steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="relative min-h-48 border border-[#EDEDED] border-t-2 border-t-[#B59B5A] bg-white p-6 md:min-h-56 md:p-10"
                  >
                    <div className="mb-5 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#B59B5A] text-[12px] font-semibold text-[#9A7D3D]"
                      >
                        {index + 1}
                      </span>
                      <h3 className="text-[22px] leading-[30px] font-semibold text-[#111111]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-[16px] leading-[26px] text-[#4A4A4A]">
                      {step.text}
                    </p>
                    {index < 2 && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-10 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center text-[#B59B5A] md:-right-11 md:-bottom-auto md:left-auto md:top-1/2 md:h-12 md:w-12 md:-translate-y-1/2 md:translate-x-0"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-5 w-5 rotate-90 md:rotate-0"
                        >
                          <path d="M5 12h14M14 7l5 5-5 5" />
                        </svg>
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </motion.div>

            <div className="grid grid-cols-1 gap-px border border-[#EDEDED] bg-[#EDEDED] md:grid-cols-3">
              {content.ia.navigationExperience.patterns.map(
                (pattern, index) => (
                  <motion.article
                    key={pattern.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.55, delay: 0.06 * index }
                    }
                    className="border-t-2 border-t-[#B59B5A] bg-white p-6 md:p-10"
                  >
                    <div className="mb-5">
                      <NavigationPatternIcon icon={pattern.icon} />
                    </div>
                    <h3 className="mb-3 text-[22px] leading-[30px] font-semibold text-[#111111]">
                      {pattern.title}
                    </h3>
                    <p className="text-[16px] leading-[26px] text-[#4A4A4A]">
                      {pattern.text}
                    </p>
                  </motion.article>
                ),
              )}
            </div>
          </div>

          <div id="sobha-page-level" className="mb-16 scroll-mt-8">
            <SectionLabel>Secondary pages</SectionLabel>
            <h3 className="mb-8 text-[22px] leading-[30px] font-semibold text-[#111111] md:text-[28px] md:leading-[36px]">
              Page-level content
            </h3>
            <div className="grid grid-cols-1 gap-px border border-[#EDEDED] bg-[#EDEDED] sm:grid-cols-2 lg:grid-cols-3">
              {content.ia.pageLevel.map((page) => (
                <article
                  key={page.label}
                  className={`min-h-48 bg-white p-6 ${"generic" in page && page.generic ? "border-l-2 border-dashed border-[#B59B5A]" : ""}`}
                >
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <h4 className="text-[16px] leading-[24px] font-semibold text-[#111111]">
                      {page.label}
                    </h4>
                    {"generic" in page && page.generic && (
                      <span className="flex-shrink-0 border border-dashed border-[#B59B5A] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#9A7D3D]">
                        Illustrative
                      </span>
                    )}
                  </div>
                  <ul className="space-y-2">
                    {page.children.map((item) => (
                      <li
                        key={item.label}
                        className="flex gap-2 text-[14px] leading-[20px] text-[#4A4A4A]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-[#B59B5A]"
                        />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-4 text-[12px] leading-[18px] text-[#4A4A4A]">
              Illustrative: sub-pages not confirmed.
            </p>
          </div>

          <div id="sobha-ia-decisions" className="scroll-mt-8">
            <SectionLabel>Structure</SectionLabel>
            <h3 className="mb-8 text-[22px] leading-[30px] font-semibold text-[#111111] md:text-[28px] md:leading-[36px]">
              IA decisions
            </h3>
            <BulletList items={content.ia.decisions} />
          </div>
        </section>

        <div className="mb-16">
          <img src={SobhaFinal1} alt="SOBHA website homepage placeholder" />
        </div>

        <div className="mb-16">
          <img src={SobhaFinal2} alt="SOBHA website homepage placeholder" />
        </div>

        <footer className="border-t border-[#EDEDED] pt-10 pb-4">
          <p className="mb-3 text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]">
            Next project
          </p>
          <button
            type="button"
            onClick={navigateNext}
            className="group flex w-full items-end justify-between text-left"
            aria-label="View the Raydius case study"
          >
            <span className="text-[28px] leading-[36px] font-semibold text-[#111111] md:text-[40px] md:leading-[48px]">
              Raydius
            </span>
            <span
              className="text-2xl text-[#111111] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </button>
        </footer>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.label} lightbox`}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#B59B5A]"
            aria-label="Close lightbox"
          >
            ×
          </button>
          <figure
            className="max-h-[90vh] max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            {lightbox.src ? (
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[82vh] max-w-full object-contain"
              />
            ) : (
              <div
                className="flex max-h-[82vh] max-w-full items-center justify-center border border-dashed border-[#B59B5A] bg-[#EDEDED] px-10 py-20 text-[14px] font-light uppercase tracking-[0.08em] text-[#4A4A4A]"
                aria-label={lightbox.alt}
              >
                {lightbox.label}
              </div>
            )}
          </figure>
        </div>
      )}
    </div>
  );
}
