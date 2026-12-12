import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SEO } from "../components/SEO";
import { About } from "../components/sections/About";
import { ProjectCard } from "../components/common/ProjectCard";
import { projects } from "../components/sections/Work";
import { homePageContent } from "../data/homePage";
import resumePdf from "../Images/Mohammed Aslam K - Resume 2026.pdf";

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredRoutes = ["tradingapp", "raydius", "sobha"];
  const featuredCards = featuredRoutes
    .map((route) => projects.find((project) => project.route === route))
    .filter((project): project is (typeof projects)[number] => Boolean(project))
    .map((project) =>
      project.route === "tradingapp"
        ? { ...project, title: "IG Crypto", comingSoon: false }
        : { ...project, comingSoon: false },
    );

  return (
    <>
      <SEO
        title="Aslam K — Product Designer & UI Engineer"
        description="Aslam K designs and ships accessible digital products with AI agents, from specification and design systems to production-ready interfaces."
        path="/"
      />

      <main>
        <section
          className="px-4 py-16 md:px-8 md:py-24"
          aria-labelledby="home-title"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {homePageContent.linkedinTitle &&
                !homePageContent.linkedinTitle.includes("{{") && (
                  <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {homePageContent.linkedinTitle}
                  </p>
                )}
              <h1
                id="home-title"
                className="max-w-4xl text-[clamp(1.575rem,4.2vw,3.325rem)] leading-[1.05] tracking-tight font-medium"
              >
                I design and ship products with AI agents, from spec to
                production.
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">
                10+ years across UX, design systems and front-end engineering.
                Today I work agent-first: writing specs, defining design tokens
                and guardrails, and directing coding agents to build accessible,
                production-ready interfaces.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="/case-studies"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate("case-studies");
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  View case studies
                </a>
                <a
                  href="mailto:aslam.keralam@gmail.com"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  Get in touch{" "}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  Open for work
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-4 py-16 md:px-8" aria-labelledby="what-title">
          <div className="max-w-6xl mx-auto">
            <h2
              id="what-title"
              className="mb-8 text-base font-semibold uppercase tracking-widest text-gray-900"
            >
              What I do
            </h2>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 md:grid-cols-3">
              {homePageContent.whatIDo.map((item) => (
                <article key={item.title} className="bg-white p-6 md:p-8">
                  <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 md:px-8" aria-labelledby="work-title">
          <div className="max-w-6xl mx-auto">
            <h2
              id="work-title"
              className="mb-8 text-base font-semibold uppercase tracking-widest text-gray-900"
            >
              How I work
            </h2>
            <ol className="grid grid-cols-1 gap-3 md:grid-cols-6">
              {homePageContent.workSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="relative border-l border-slate-300 py-2 pl-5 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pt-5"
                >
                  <span
                    className="mb-3 block h-2 w-2 rounded-full bg-slate-900 md:absolute md:-top-[3px]"
                    aria-hidden="true"
                  />
                  <span className="mb-1 block text-xs font-semibold text-slate-400">
                    0{index + 1}
                  </span>
                  <h3 className="text-sm font-semibold">{step.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {step.line}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-slate-600">
              Agents accelerate the work. Design judgment, review gates and
              accessibility checks stay human.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 md:px-8" aria-labelledby="agents-title">
          <div className="max-w-6xl mx-auto">
            <h2
              id="agents-title"
              className="mb-8 text-base font-semibold uppercase tracking-widest text-gray-900"
            >
              Built with agents
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {homePageContent.builtWithAgents.map((project: any) => (
                <article
                  key={project.title}
                  className={`rounded-2xl border p-6 ${project.comingSoon ? "border-dashed border-slate-300 bg-slate-50" : "border-gray-100 bg-white"}`}
                >
                  <h3 className="text-base font-semibold text-gray-900">
                    {project.title === "{{PROJECT_3}}"
                      ? "Coming soon"
                      : project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                  {!project.comingSoon && (
                    <dl className="mt-6 space-y-2 text-sm">
                      {project.role && !project.role.includes("{{") && (
                        <>
                          <dt className="font-semibold text-slate-900">Role</dt>
                          <dd className="text-slate-500">{project.role}</dd>
                        </>
                      )}
                      {project.stack && !project.stack.includes("{{") && (
                        <>
                          <dt className="font-semibold text-slate-900">
                            Stack
                          </dt>
                          <dd className="text-slate-500">{project.stack}</dd>
                        </>
                      )}
                      {project.outcome && !project.outcome.includes("{{") && (
                        <>
                          <dt className="font-semibold text-slate-900">
                            Outcome
                          </dt>
                          <dd className="text-slate-500">{project.outcome}</dd>
                        </>
                      )}
                      {project.workflowNotes &&
                        !project.workflowNotes.includes("{{") && (
                          <>
                            <dt className="font-semibold text-slate-900">
                              Workflow
                            </dt>
                            <dd className="text-slate-500">
                              {project.workflowNotes}
                            </dd>
                          </>
                        )}
                    </dl>
                  )}
                  {project.link && !project.link.includes("{{") && (
                    <a
                      href={project.link}
                      className="mt-5 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline"
                    >
                      Open project <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="px-4 py-16 md:px-8"
          aria-labelledby="featured-title"
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2
                id="featured-title"
                className="text-base font-semibold uppercase tracking-widest text-gray-900"
              >
                Featured case studies
              </h2>
              <a
                href="/case-studies"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate("case-studies");
                }}
                className="text-sm font-semibold underline-offset-4 hover:underline"
              >
                View all case studies
              </a>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {featuredCards.map((project, index) =>
                project.comingSoon ? (
                  <article
                    key={project.title}
                    className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 aspect-[16/11] flex flex-col justify-between"
                  >
                    <span className="text-xs uppercase tracking-widest text-slate-400">
                      {project.year}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        Coming soon
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">
                        Details coming soon
                      </p>
                    </div>
                  </article>
                ) : (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={index}
                    onClick={() => onNavigate(project.route)}
                  />
                ),
              )}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 md:px-8" aria-labelledby="toolbox-title">
          <div className="max-w-6xl mx-auto">
            <h2
              id="toolbox-title"
              className="mb-8 text-base font-semibold uppercase tracking-widest text-gray-900"
            >
              Toolbox
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {homePageContent.toolbox.map((group) => (
                <div key={group.group}>
                  <h3 className="text-sm font-semibold">{group.group}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="px-4 py-16 md:px-8"
          aria-labelledby="experience-title"
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
              <h2
                id="experience-title"
                className="text-base font-semibold uppercase tracking-widest text-gray-900"
              >
                Experience snapshot
              </h2>
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold underline-offset-4 hover:underline"
              >
                Download resume
              </a>
            </div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {homePageContent.experience.map((item) => (
                <div
                  key={item.company}
                  className="grid gap-2 py-5 md:grid-cols-[1fr_1fr_2fr]"
                >
                  <h3 className="text-sm font-semibold">{item.company}</h3>
                  <p className="text-sm text-slate-500">{item.dates}</p>
                  {!item.title.includes("{{") ? (
                    <p className="text-sm text-slate-600">{item.title}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <About />
      </main>
    </>
  );
}
