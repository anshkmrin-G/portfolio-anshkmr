import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Globe, Mail } from 'lucide-react';
import { SITE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: leave mailto link accessible
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#080B0A] pt-28 pb-12 sm:pt-36"
    >
      {/* Cinematic atmospheric glow behind contact card */}
      <div
        className="ambient-breathe pointer-events-none absolute left-1/2 top-[38%] h-[500px] w-[720px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248,0.45) 0%, rgba(139,158,255,0.28) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card border-glow-ring rounded-[32px] p-[1px]"
        >
          <div className="relative z-10 rounded-[31px] bg-white/[0.025] px-6 py-14 text-center backdrop-blur-2xl sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0 subtle-grid opacity-30 rounded-[31px]" />

            <div className="relative z-10 mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/[0.07] px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#38BDF8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] pulse-dot" />
                {SITE.availability}
              </span>

              <h2 className="mt-8 font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#F4F7F2]">
                HAVE AN IDEA?
                <br />
                <span className="font-serif-accent italic font-normal text-[#38BDF8]">
                  LET&apos;S BUILD IT.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#929A93] sm:text-base">
                Whether you need a modern website, an interactive 3D experience,
                or an AI automation system tailored to your workflow — reach out
                and let&apos;s talk through what you&apos;re building.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton
                  href={`mailto:${SITE.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-7 py-3.5 text-sm font-semibold text-[#080B0A] transition-all hover:bg-[#7dd3fc] hover:shadow-[0_14px_40px_-10px_rgba(56, 189, 248,0.58)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{SITE.email}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F4F7F2]/16 bg-[#111713]/70 px-6 py-3.5 text-sm font-medium text-[#F4F7F2] backdrop-blur-md transition-colors hover:border-[#8B9EFF]/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#38BDF8]" />
                      <span className="text-[#38BDF8]">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#8B9EFF]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </MagneticButton>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-[#929A93]">
                <a
                  href={`https://${SITE.domain}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F7F2]"
                  data-cursor="interactive"
                >
                  <Globe className="h-3.5 w-3.5 text-[#8B9EFF]" />
                  <span>{SITE.domain}</span>
                </a>
                <span className="text-[#F4F7F2]/20">·</span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F7F2]"
                  data-cursor="interactive"
                >
                  <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Direct Email</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Clean Minimal Footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#F4F7F2]/10 pt-8 text-xs text-[#929A93] sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 font-mono-tech text-[10px] text-[#38BDF8]">
              {SITE.initials}
            </span>
            <span className="font-mono-tech tracking-[0.12em] text-[#F4F7F2]/80">
              {SITE.name}
            </span>
          </div>

          <p className="font-mono-tech text-[11px]">
            © {new Date().getFullYear()} {SITE.name} · Crafted with Three.js,
            GLSL &amp; Motion
          </p>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#929A93] transition-colors hover:text-[#38BDF8]"
            data-cursor="interactive"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
