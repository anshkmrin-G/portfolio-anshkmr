import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const springConfig = { stiffness: 750, damping: 42, mass: 0.25 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, [data-cursor="interactive"], input, textarea')
      );
      setHovered(isInteractive);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [x, y, visible]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden="true">
      <motion.div
        style={{
          x,
          y,
          transformOrigin: '8px 3px',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.86 : hovered ? 1.16 : 1,
          rotate: pressed ? -8 : hovered ? -4 : 0,
        }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0 -ml-[8px] -mt-[3px]"
      >
        <svg
          width="30"
          height="32"
          viewBox="0 0 24 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: hovered
              ? 'drop-shadow(0 4px 12px rgba(56, 189, 248,0.45)) drop-shadow(0 2px 4px rgba(0,0,0,0.65))'
              : 'drop-shadow(0 3px 8px rgba(0,0,0,0.6))',
          }}
        >
          <path
            d="M8.5 2.5C8.5 1.4 9.4 0.5 10.5 0.5C11.6 0.5 12.5 1.4 12.5 2.5V10.2C12.8 9.8 13.4 9.5 14 9.5C14.9 9.5 15.6 10 15.9 10.8C16.3 10.4 16.8 10.2 17.4 10.2C18.3 10.2 19.1 10.8 19.4 11.6C19.7 11.4 20.1 11.2 20.6 11.2C21.7 11.2 22.5 12.1 22.5 13.2V17.4C22.5 21.4 19.4 24.5 15.4 24.5H12.4C9.5 24.5 7.3 23.2 5.7 20.9L2.2 15.8C1.6 14.9 1.8 13.6 2.8 13C3.7 12.4 5 12.6 5.6 13.5L7.6 16.2L8.5 15.7V2.5Z"
            fill={hovered ? '#38BDF8' : '#F4F7F2'}
            stroke="#080B0A"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M12.5 10.2V14.5M15.9 10.8V14.8M19.4 11.6V15.2"
            stroke="#080B0A"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
