import { Hero } from "../components/sections/Hero";
import { Work } from "../components/sections/Work";
import { About } from "../components/sections/About";
import { SEO } from "../components/SEO";

interface CaseStudiesPageProps {
  onNavigate: (path: string) => void;
}

export function CaseStudiesPage({ onNavigate }: CaseStudiesPageProps) {
  return (
    <>
      <SEO
        title="Case Studies — Aslam K"
        description="Selected UX design, design systems and front-end engineering case studies by Aslam K."
        path="/case-studies"
      />
      <Hero />
      <Work onNavigate={onNavigate} />
      <About />
    </>
  );
}
