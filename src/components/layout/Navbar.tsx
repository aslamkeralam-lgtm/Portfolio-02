import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import profileIcon from "../../Images/profileIcon.png";
import resumePdf from "../../Images/Mohammed Aslam K - Resume 2026.pdf";

interface NavbarProps {
  currentRoute: string;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const isHome = currentRoute === "design";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY.current;

      setIsScrolled(currentScrollY > 8);

      if (currentScrollY <= 8) {
        setIsVisible(true);
      } else if (scrollDifference > 6) {
        setIsVisible(false);
      } else if (scrollDifference < -6) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (path: string) => {
    onNavigate(path);
  };

  return (
    <>
      {/* Keeps the page content from jumping when the fixed navbar appears or hides. */}
      <div className="h-20 md:h-24" aria-hidden="true" />
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{
          opacity: 1,
          y: isVisible ? 0 : "-110%",
        }}
        transition={{
          opacity: { duration: 0.35 },
          y: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
        }}
        className={`fixed inset-x-0 top-0 z-50 px-4 py-4 md:px-8 md:py-6 transition-[background-color,border-color,box-shadow] duration-300 ${
          isScrolled
            ? "border-b border-border/60 bg-background/90 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md"
            : "bg-background"
        }`}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm font-medium text-foreground">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                handleNavigate("design");
              }}
              className="block"
            >
              <img src={profileIcon} alt="Logo" className="h-12 w-auto" />
            </a>
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                handleNavigate("design");
              }}
              className="text-sm font-medium text-foreground hover:text-foreground/80"
            >
              <h3>Aslam K</h3>
            </a>
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors text-foreground/70 hover:text-foreground"
            >
              Resume
            </a>
            {!isHome && (
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  handleNavigate("design");
                }}
                className="transition-colors text-foreground/70 hover:text-foreground"
              >
                Other Case studies
              </a>
            )}
          </div>
        </div>
      </motion.nav>
    </>
  );
}
