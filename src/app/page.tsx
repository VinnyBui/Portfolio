import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ScrollAnimations from "@/components/features/ScrollAnimations";
import RevealOnScroll from "@/components/features/RevealOnScroll";

export default function Home() {
  return (
    <>
      <ScrollAnimations />
      <RevealOnScroll />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
    </>
  );
}
