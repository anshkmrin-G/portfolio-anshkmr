import { motion } from 'framer-motion';
import { Cpu, Layers, Sparkles } from 'lucide-react';

const FOCUS_PILLARS = [
  {
    icon: Layers,
    label: 'Product Engineering',
    value: 'Design to Ship',
    detail: 'Bridging visual craft with practical full-stack architecture.',
    accent: '#38BDF8',
  },
  {
    icon: Cpu,
    label: 'AI & Automation',
    value: 'Practical Systems',
    detail: 'Voice agents, LLM pipelines, and workflows that cut manual effort.',
    accent: '#8B9EFF',
  },
  {
    icon: Sparkles,
    label: 'Creative Web',
    value: '3D & Shaders',
    detail: 'Interactive WebGL scenes, fluid motion, and tactile glass UI.',
    accent: '#A78BFA',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[#080B0A] py-28 sm:py-36"
    >
      {/* Subtle atmospheric glow */}
      <div
        className="pointer-events-none absolute right-[-8%] top-[18%] h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #38BDF8 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Left editorial headline */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#38BDF8]/70" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                01 / About
              </span>
            </div>
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-[#F4F7F2] sm:text-5xl lg:text-[3.5rem]">
              Beyond The{' '}
              <span className="font-serif-accent italic font-normal text-[#38BDF8]">
                Code.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#929A93] sm:text-base">
              Ansh Kumar is a developer focused on building practical digital
              products, AI-driven automation systems, and modern web experiences
              that balance clarity with unmistakable visual craft.
            </p>

            {/* Small floating quote plate */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="glass-card mt-8 rounded-2xl p-5"
            >
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8B9EFF]">
                Philosophy
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F4F7F2]/90">
                Good software shouldn&apos;t just work — it should feel effortless,
                intentional, and solve a real problem without unnecessary noise.
              </p>
            </motion.div>
          </motion.div>

          {/* Right asymmetric glass story & pillar cards */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card glass-card-hover rounded-3xl p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F7F2]/10 pb-5">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#929A93]">
                  Personal Profile
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F4F7F2]/10 bg-[#F4F7F2]/[0.04] px-3 py-1 font-mono-tech text-[10px] text-[#F4F7F2]/80">
                  Builder · Developer · Problem Solver
                </span>
              </div>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#C9D0CA] sm:text-base">
                <p>
                  I work at the intersection of modern frontend engineering,
                  interactive 3D design, and AI automation. From sleek brand
                  websites to intelligent voice agents and automated workflows,
                  I care about both how a product feels on screen and how
                  dependably it runs underneath.
                </p>
                <p>
                  Instead of reaching for generic templates, I build tailored
                  experiences rooted in real utility — combining clean code,
                  thoughtful typography, frosted-glass interfaces, and subtle
                  motion that guides attention rather than distracting from it.
                </p>
              </div>
            </motion.div>

            {/* Asymmetric staggered floating pillar cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {FOCUS_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.label}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.14 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -6, scale: 1.015 }}
                    className={`glass-card glass-card-hover glass-shimmer rounded-2xl p-5 ${
                      idx === 1 ? 'sm:translate-y-4' : ''
                    }`}
                  >
                    <div
                      className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[#F4F7F2]/10 bg-[#F4F7F2]/[0.04]"
                      style={{ color: pillar.accent }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#929A93]">
                      {pillar.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-medium text-[#F4F7F2]">
                      {pillar.value}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#929A93]">
                      {pillar.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
