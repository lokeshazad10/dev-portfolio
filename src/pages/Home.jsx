import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import CustomCursor from "../components/CustomCursor";
import DotGrid from "../components/Dotgrid";
import SiteFooter from "../components/layout/SiteFooter";
import SiteHeader from "../components/layout/SiteHeader";
import AboutSection from "../components/sections/AboutSection";
import ContactSection from "../components/sections/ContactSection";
import EducationSection from "../components/sections/EducationSection";
import HeroSection from "../components/sections/HeroSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import SkillsMarquee from "../components/sections/SkillsMarquee";

export default function Home({ page = "home", isDarkMode, onToggleTheme }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div
      data-theme={isDarkMode ? "dark" : "light"}
      className="relative isolate min-h-screen overflow-hidden bg-(--color-page) font-sans text-(--color-text-primary)"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-55"
      >
        <DotGrid
          baseColor={isDarkMode ? "#4b5058" : "#d5d7da"}
          activeColor={isDarkMode ? "#d1d5db" : "#343a40"}
          dotSize={3}
          gap={20}
          proximity={150}
          strength={0.8}
          tension={0.35}
          glow={0.35}
          fade={0}
          opacity={0.95}
          clickShock={false}
        />
      </div>
      <div className="relative z-10">
        <CustomCursor />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-64 top-40 h-152 w-152 rounded-full bg-(--color-glow-indigo) blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-72 top-192 h-168 w-2xl rounded-full bg-(--color-glow-cyan) blur-[170px]"
        />

        <SiteHeader isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

        <main key={pathname} className="page-transition">
          {page === "home" && <HeroSection />}
          {page === "home" && <SkillsMarquee />}
          {(page === "home" || page === "about") && <AboutSection />}
          {(page === "home" || page === "projects") && (
            <ProjectsSection page={page} />
          )}
          {(page === "home" || page === "education") && <EducationSection />}
          {(page === "home" || page === "contact") && <ContactSection />}
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
