import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[65] h-[2px] bg-gradient-to-r from-[#38BDF8] via-[#8B9EFF] to-[#A78BFA] shadow-[0_0_12px_rgba(56,189,248,0.8)]"
    />
  );
}
