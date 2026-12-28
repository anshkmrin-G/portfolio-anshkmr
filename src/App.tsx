import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PaperBurnTransition } from './components/PaperBurnTransition';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { WhatIBuildSection } from './components/WhatIBuildSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080B0A] text-[#F4F7F2]">
        {/* Subtle cinematic grain overlay */}
        <div className="film-grain" aria-hidden="true" />
        <ScrollProgress />
        <CustomCursor />
        <Navbar />

        <main>
          <HeroSection />
          <PaperBurnTransition />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <WhatIBuildSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
