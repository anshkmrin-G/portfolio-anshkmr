import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { FlutedGlassBackground } from './FlutedGlassBackground';

export function HeroSection() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const nameWords = SITE.name.split(' ');

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080B0A] text-[#F4F7F2] pt-28 pb-24 sm:pt-32"
    >
      {/* Interactive Vertical Fluted / Reeded Glass WebGL Background (exact reference palette) */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <FlutedGlassBackground reducedMotion={reducedMotion} />
      </motion.div>

      {/* Subtle floating light orbs */}
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -22, 0], x: [0, 14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[22%] z-[1] h-64 w-64 rounded-full bg-[#38BDF8]/12 blur-[90px]"
      />
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, 18, 0], x: [0, -12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        aria-hidden="true"
        className="pointer-events-none absolute left-[24%] bottom-[16%] z-[1] h-56 w-56 rounded-full bg-[#8B9EFF]/12 blur-[85px]"
      />

      {/* Subtle vignette for crystal-clear typography contrast */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,11,10,0.62) 0%, rgba(8,11,10,0.28) 52%, rgba(8,11,10,0.18) 100%), linear-gradient(180deg, rgba(8,11,10,0.22) 0%, transparent 32%, rgba(8,11,10,0.72) 100%)',
        }}
      />

      {/* Foreground Content with smooth scroll-linked parallax */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-between px-6 sm:px-10"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass-pill mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] pulse-dot" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#F4F7F2]/85">
              Digital Studio · {SITE.domain}
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(3.2rem,8.4vw,6.4rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[#F4F7F2] drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)]">
            {nameWords.map((word, idx) => (
              <span key={word} className="inline-block overflow-hidden pr-[0.22em] align-top">
                <motion.span
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.16 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[#38BDF8] sm:text-[13px]"
          >
            {SITE.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#E3E8E3] sm:text-lg"
          >
            &ldquo;{SITE.tagline}&rdquo;
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#080B0A] shadow-[0_14px_34px_-12px_rgba(56, 189, 248,0.55)] transition-all hover:bg-[#7dd3fc]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('contact')}
              className="liquid-glass-pill group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#F4F7F2] transition-all hover:brightness-110"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4 text-[#8B9EFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 flex items-end justify-between gap-4 border-t border-[#F4F7F2]/12 pt-6"
        >
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="group inline-flex items-center gap-3 text-xs text-[#C8CFC9] transition-colors hover:text-[#F4F7F2]"
            data-cursor="interactive"
          >
            <span className="liquid-glass-pill flex h-8 w-5 items-start justify-center rounded-full p-1">
              <motion.span
                animate={reducedMotion ? undefined : { y: [0, 10, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-1 rounded-full bg-[#38BDF8]"
              />
            </span>
            <span className="font-mono-tech uppercase tracking-[0.18em]">
              Scroll to ignite transition
            </span>
          </button>

          <div className="hidden sm:flex items-center gap-6 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#C8CFC9]/80">
            <span>Fluted Glass · WebGL</span>
            <span className="text-[#F4F7F2]/30">/</span>
            <span>Move cursor to refract light</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
