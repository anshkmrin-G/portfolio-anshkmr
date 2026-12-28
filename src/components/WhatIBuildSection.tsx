import { motion } from 'framer-motion';
import { CAPABILITIES } from '../data/portfolio';

export function WhatIBuildSection() {
  return (
    <section className="relative w-full bg-[#080B0A] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#38BDF8]/70" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
              04 / What I Build
            </span>
          </div>
          <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-[#F4F7F2] sm:text-5xl">
            Solutions designed for{' '}
            <span className="font-serif-accent italic font-normal text-[#38BDF8]">
              impact.
            </span>
          </h2>
        </motion.div>

        <div className="divide-y divide-[#F4F7F2]/10 border-y border-[#F4F7F2]/10">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-[#F4F7F2]/[0.025] md:grid-cols-12 md:items-center md:gap-8 md:px-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#38BDF8] via-[#8B9EFF] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <div className="md:col-span-1">
                <span
                  className="font-mono-tech text-xs tracking-[0.14em]"
                  style={{ color: cap.accent }}
                >
                  {cap.index}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-medium text-[#F4F7F2] transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                  {cap.title}
                </h3>
              </div>

              <div className="md:col-span-4">
                <p className="text-sm leading-relaxed text-[#929A93]">
                  {cap.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
                {cap.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#F4F7F2]/10 bg-[#F4F7F2]/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-[#C5CCC6]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
