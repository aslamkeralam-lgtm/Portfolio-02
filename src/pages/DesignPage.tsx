import { Hero } from "../components/sections/Hero";
import { Work } from "../components/sections/Work";
import { About } from "../components/sections/About";
import { SEO } from "../components/SEO";

interface DesignPageProps {
  onNavigate: (path: string) => void;
}

export function DesignPage({ onNavigate }: DesignPageProps) {
  return (
    <>
      <SEO
        title="Aslam K – UX Design Lead | UI/UX, Design Systems, React"
        description="UX Design Lead with 10+ years of experience in UX strategy, design systems, AI-enabled workflows, product strategy and React front-end development today."
        path="/"
      />
      <Hero />
      <Work onNavigate={onNavigate} />
      <About />
    </>
  );
}
