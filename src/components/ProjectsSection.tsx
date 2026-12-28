import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';

function ProjectVisual({ project }: { project: Project }) {
  const accentMap = {
    lime: '#38BDF8',
    blue: '#8B9EFF',
    violet: '#A78BFA',
  };
  const accent = accentMap[project.accent];

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#F4F7F2]/10 bg-[#0c110e]">
      {/* Base atmospheric gradient */}
      <div
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{
          background:
            project.visualVariant === 'botanical'
              ? 'radial-gradient(circle at 28% 35%, rgba(56, 189, 248,0.22), transparent 55%), radial-gradient(circle at 78% 72%, rgba(74,112,62,0.28), transparent 58%), linear-gradient(145deg, #0d1410, #090d0b)'
              : project.visualVariant === 'trade'
              ? 'radial-gradient(circle at 72% 28%, rgba(139,158,255,0.25), transparent 52%), radial-gradient(circle at 24% 80%, rgba(56, 189, 248,0.12), transparent 50%), linear-gradient(145deg, #0c1016, #080b0e)'
              : project.visualVariant === 'utility'
              ? 'radial-gradient(circle at 50% 42%, rgba(167,139,250,0.24), transparent 52%), linear-gradient(145deg, #100e18, #080b0a)'
              : project.visualVariant === 'prism'
              ? 'radial-gradient(circle at 65% 40%, rgba(56, 189, 248,0.24), transparent 45%), radial-gradient(circle at 30% 65%, rgba(139,158,255,0.22), transparent 48%), linear-gradient(145deg, #0c120f, #090c11)'
              : 'radial-gradient(circle at 50% 50%, rgba(139,158,255,0.28), transparent 48%), radial-gradient(circle at 20% 20%, rgba(167,139,250,0.16), transparent 50%), linear-gradient(145deg, #0b0f17, #080b0a)',
        }}
      />

      {/* Fine grid overlay */}
      <div className="pointer-events-none absolute inset-0 subtle-grid opacity-50" />

      {/* Abstract geometric preview art (never fake screenshots) */}
      <div className="relative flex h-full w-full items-center justify-center p-6">
        {project.visualVariant === 'botanical' && (
          <div className="relative flex items-center justify-center">
            <div className="h-28 w-28 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/[0.06] backdrop-blur-sm transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute h-20 w-20 rounded-full border border-[#F4F7F2]/25 bg-[#F4F7F2]/[0.04]" />
            <div className="absolute h-3 w-3 rounded-full bg-[#38BDF8] shadow-[0_0_20px_rgba(56, 189, 248,0.85)]" />
          </div>
        )}

        {project.visualVariant === 'trade' && (
          <div className="grid grid-cols-3 gap-2.5 transition-transform duration-700 group-hover:scale-105">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-9 w-12 rounded-lg border border-[#8B9EFF]/25 bg-[#8B9EFF]/[0.07] backdrop-blur-sm"
                style={{ opacity: 0.45 + n * 0.08 }}
              />
            ))}
          </div>
        )}

        {project.visualVariant === 'utility' && (
          <div className="flex w-44 flex-col gap-2.5 rounded-xl border border-[#A78BFA]/30 bg-[#0d0c14]/70 p-3.5 backdrop-blur-md transition-transform duration-700 group-hover:scale-105">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
              <span className="h-1.5 w-12 rounded-full bg-[#F4F7F2]/20" />
            </div>
            <div className="h-2 w-full rounded-full bg-[#F4F7F2]/10" />
            <div className="h-2 w-4/5 rounded-full bg-[#A78BFA]/35" />
            <div className="h-2 w-2/3 rounded-full bg-[#F4F7F2]/10" />
          </div>
        )}

        {project.visualVariant === 'prism' && (
          <div className="relative flex items-center justify-center transition-transform duration-700 group-hover:rotate-12 group-hover:scale-105">
            <div className="h-24 w-24 rotate-45 rounded-2xl border border-[#38BDF8]/45 bg-gradient-to-br from-[#38BDF8]/15 to-[#8B9EFF]/10 backdrop-blur-md" />
            <div className="absolute h-16 w-16 rotate-12 rounded-xl border border-[#F4F7F2]/30 bg-[#F4F7F2]/[0.05]" />
          </div>
        )}

        {project.visualVariant === 'voice' && (
          <div className="flex items-center gap-1.5">
            {[24, 42, 62, 34, 72, 48, 30, 56, 28].map((h, idx) => (
              <motion.span
                key={idx}
                animate={{ height: [h * 0.65, h, h * 0.65] }}
                transition={{
                  duration: 2.1 + idx * 0.14,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  backgroundColor: idx % 2 === 0 ? '#8B9EFF' : '#A78BFA',
                }}
                className="w-1.5 rounded-full opacity-80"
              />
            ))}
          </div>
        )}

        {/* Top labels */}
        <span className="absolute left-3.5 top-3.5 rounded-full border border-[#F4F7F2]/12 bg-[#080B0A]/65 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#F4F7F2]/80 backdrop-blur-md">
          {project.index} · {project.status}
        </span>

        <span
          className="absolute right-3.5 top-3.5 h-2 w-2 rounded-full"
          style={{
            backgroundColor: accent,
            boxShadow: `0 0 12px ${accent}`,
          }}
        />
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onSelect,
  index,
}: {
  project: Project;
  onSelect: (p: Project) => void;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 6,
      rotateY: px * 6,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: (index % 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        data-cursor="interactive"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition:
            tilt.rotateX === 0 && tilt.rotateY === 0
              ? 'transform 0.5s cubic-bezier(0.22,1,0.36,1)'
              : 'transform 0.1s ease-out',
        }}
        className="group border-glow-ring glass-card glass-card-hover flex h-full cursor-pointer flex-col rounded-2xl p-[1px]"
      >
        <div className="relative z-10 flex h-full flex-col rounded-[15px] bg-white/[0.025] p-4 backdrop-blur-2xl">
          <ProjectVisual project={project} />

          <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#929A93]">
                {project.category}
              </p>
              <div className="mt-1 flex items-center justify-between gap-2.5">
                <h3 className="font-display text-lg font-semibold text-[#F4F7F2]">
                  {project.title}
                </h3>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F4F7F2]/12 bg-[#F4F7F2]/[0.04] text-[#F4F7F2] transition-all group-hover:border-[#38BDF8]/50 group-hover:bg-[#38BDF8]/15 group-hover:text-[#38BDF8]">
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#929A93]">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {project.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#F4F7F2]/10 bg-[#F4F7F2]/[0.03] px-2 py-0.5 font-mono-tech text-[9.5px] text-[#C5CCC6]"
                >
                  {tech}
                </span>
              ))}
              {project.stack.length > 3 && (
                <span className="rounded-full border border-[#F4F7F2]/10 bg-[#F4F7F2]/[0.03] px-2 py-0.5 font-mono-tech text-[9.5px] text-[#929A93]">
                  +{project.stack.length - 3}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden bg-[#080B0A] py-28 sm:py-36"
    >
      <div
        className="pointer-events-none absolute left-[-10%] top-[28%] h-[460px] w-[460px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #8B9EFF 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#38BDF8]/70" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                02 / Selected Work
              </span>
            </div>
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-[#F4F7F2] sm:text-5xl">
              Built to{' '}
              <span className="font-serif-accent italic font-normal text-[#8B9EFF]">
                solve
              </span>{' '}
              real problems.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#929A93]">
            Click any card to inspect the project scope, highlights, and
            technology stack. Abstract visual previews are used where live
            screenshots are not yet provided.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[65] flex items-center justify-center bg-[#040605]/80 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-dock glass-dock-scrolled relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F7F2]/14 bg-[#F4F7F2]/[0.05] text-[#F4F7F2] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                {selected.index} / {selected.category}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#F4F7F2]">
                {selected.title}
              </h3>

              <div className="mt-6">
                <ProjectVisual project={selected} />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#C9D0CA] sm:text-base">
                {selected.description}
              </p>

              <div className="mt-6 space-y-2.5">
                <p className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#929A93]">
                  <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Key Focus Areas
                </p>
                {selected.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#F4F7F2]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F7F2]/10 pt-5">
                <div className="flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#F4F7F2]/12 bg-[#F4F7F2]/[0.04] px-3 py-1 font-mono-tech text-[11px] text-[#F4F7F2]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {selected.link && (
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#080B0A] transition-colors hover:bg-[#7dd3fc]"
                  >
                    <span>Visit Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
