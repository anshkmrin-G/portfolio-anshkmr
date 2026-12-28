import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SKILL_CATEGORIES,
  SKILL_NODES,
  type SkillCategoryId,
  type SkillNode,
} from '../data/portfolio';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryId>('all');
  const [hoveredNode, setHoveredNode] = useState<SkillNode | null>(SKILL_NODES[0]);

  const filteredNodes = useMemo(() => {
    if (activeCategory === 'all') return SKILL_NODES;
    return SKILL_NODES.filter((node) => node.category === activeCategory);
  }, [activeCategory]);

  const activeCategoryMeta = SKILL_CATEGORIES.find((c) => c.id === activeCategory);

  const isConnected = (node: SkillNode) => {
    if (!hoveredNode) return false;
    return (
      hoveredNode.id === node.id ||
      hoveredNode.connections.includes(node.id) ||
      node.connections.includes(hoveredNode.id)
    );
  };

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-[#080B0A] py-28 sm:py-36"
    >
      <div
        className="pointer-events-none absolute right-[-6%] bottom-[12%] h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #A78BFA 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#38BDF8]/70" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
              03 / Capabilities & Stack
            </span>
          </div>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-[#F4F7F2] sm:text-5xl">
              Connected{' '}
              <span className="font-serif-accent italic font-normal text-[#38BDF8]">
                Systems.
              </span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#929A93]">
              Hover or select any skill node to explore how technologies connect
              across frontend, backend, AI automation, and creative WebGL builds.
            </p>
          </div>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            data-cursor="interactive"
            className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              activeCategory === 'all'
                ? 'text-[#080B0A]'
                : 'border border-[#F4F7F2]/12 bg-[#111713]/60 text-[#929A93] hover:border-[#F4F7F2]/25 hover:text-[#F4F7F2]'
            }`}
          >
            {activeCategory === 'all' && (
              <motion.span
                layoutId="skill-filter-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-[#38BDF8] shadow-[0_0_20px_-4px_rgba(56,189,248,0.65)]"
              />
            )}
            <span className="relative z-10">All Skills</span>
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              data-cursor="interactive"
              className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'text-[#F4F7F2]'
                  : 'border border-[#F4F7F2]/12 bg-[#111713]/60 text-[#929A93] hover:border-[#F4F7F2]/25 hover:text-[#F4F7F2]'
              }`}
            >
              {activeCategory === cat.id && (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full border border-[#F4F7F2]/35 bg-[#F4F7F2]/[0.14]"
                />
              )}
              <span className="relative z-10">{cat.shortLabel}</span>
            </button>
          ))}
        </div>

        {/* Main Interactive Grid: Nodes + Live Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Interactive Nodes Constellation Panel */}
          <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-8">
            <div className="pointer-events-none absolute inset-0 subtle-grid opacity-40" />
            <div className="relative z-10 flex flex-wrap gap-3">
              {filteredNodes.map((node, idx) => {
                const cat = SKILL_CATEGORIES.find((c) => c.id === node.category);
                const selected = hoveredNode?.id === node.id;
                const linked = isConnected(node) && !selected;

                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.32,
                      delay: idx * 0.015,
                    }}
                    onMouseEnter={() => setHoveredNode(node)}
                    onFocus={() => setHoveredNode(node)}
                    onClick={() => setHoveredNode(node)}
                    data-cursor="interactive"
                    style={{
                      borderColor: selected
                        ? cat?.accent
                        : linked
                        ? 'rgba(244,247,242,0.38)'
                        : 'rgba(244,247,242,0.1)',
                      boxShadow: selected
                        ? `0 0 28px -8px ${cat?.accent}88`
                        : undefined,
                    }}
                    className={`group flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 text-left transition-all duration-250 backdrop-blur-md ${
                      selected
                        ? 'bg-[#F4F7F2]/[0.1]'
                        : linked
                        ? 'bg-[#F4F7F2]/[0.06]'
                        : 'bg-[#111713]/60 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                      style={{ backgroundColor: cat?.accent || '#38BDF8' }}
                    />
                    <span className="text-sm font-medium text-[#F4F7F2]">
                      {node.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Category Legend */}
            <div className="relative z-10 mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#F4F7F2]/10 pt-5">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="flex items-center gap-2 text-xs text-[#929A93]">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: cat.accent }}
                  />
                  <span>{cat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Live Detail Glass Card */}
          <div className="lg:col-span-4">
            <motion.div
              key={hoveredNode?.id || activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-card rounded-3xl p-6 sm:p-7"
            >
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#929A93]">
                {hoveredNode
                  ? SKILL_CATEGORIES.find((c) => c.id === hoveredNode.category)?.label
                  : activeCategoryMeta?.label || 'Skill Overview'}
              </p>

              <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F7F2]">
                {hoveredNode ? hoveredNode.name : 'Explore the Stack'}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#C2C9C2]">
                {hoveredNode
                  ? hoveredNode.description
                  : activeCategoryMeta?.summary ||
                    'Select a skill node to inspect how it fits into my engineering workflow.'}
              </p>

              {hoveredNode && hoveredNode.connections.length > 0 && (
                <div className="mt-6 border-t border-[#F4F7F2]/10 pt-5">
                  <p className="mb-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#929A93]">
                    Connects With
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {hoveredNode.connections.map((connId) => {
                      const conn = SKILL_NODES.find((n) => n.id === connId);
                      if (!conn) return null;
                      return (
                        <button
                          key={connId}
                          type="button"
                          onClick={() => setHoveredNode(conn)}
                          className="rounded-full border border-[#F4F7F2]/12 bg-[#F4F7F2]/[0.04] px-3 py-1 text-xs text-[#F4F7F2]/85 transition-colors hover:border-[#38BDF8]/45 hover:text-[#38BDF8]"
                        >
                          {conn.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
