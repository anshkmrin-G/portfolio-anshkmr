import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((i) => i.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActive(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex flex-col items-center px-4 pt-4 sm:pt-5 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className={`pointer-events-auto flex items-center justify-between gap-4 rounded-full px-3.5 py-2 transition-all duration-500 ${
          scrolled ? 'glass-dock glass-dock-scrolled max-w-[740px]' : 'glass-dock max-w-[780px]'
        } w-full`}
      >
        {/* Left: Logo */}
        <div className="flex items-center gap-3 pl-0.5">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-2 rounded-full pr-1 text-xs font-medium tracking-[0.14em] text-[#F4F7F2] transition-opacity hover:opacity-85"
            data-cursor="interactive"
          >
            <img
              src="/avatar.jpg"
              alt={SITE.name}
              className="h-7 w-7 rounded-full border border-[#38BDF8]/45 object-cover object-top shadow-[0_0_12px_-2px_rgba(56,189,248,0.45)]"
            />
            <span className="font-display whitespace-nowrap">{SITE.name}</span>
          </a>
        </div>

        {/* Center: Desktop links */}
        <ul className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  data-cursor="interactive"
                  className={`relative rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#F4F7F2]'
                      : 'text-[#929A93] hover:text-[#F4F7F2]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#F4F7F2]/14 bg-[#F4F7F2]/[0.08]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Mobile toggle */}
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-[#F4F7F2]/12 bg-[#F4F7F2]/[0.04] text-[#F4F7F2] transition-colors hover:border-[#38BDF8]/40"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile glass menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mt-2.5 w-full max-w-[360px] rounded-3xl p-3 glass-dock glass-dock-scrolled md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#38BDF8]/12 text-[#38BDF8]'
                          : 'text-[#F4F7F2]/85 hover:bg-[#F4F7F2]/[0.06]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-2 flex items-center gap-2 border-t border-[#F4F7F2]/10 px-4 pt-3 pb-1 text-xs text-[#929A93]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] pulse-dot" />
              <span>{SITE.availability}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
