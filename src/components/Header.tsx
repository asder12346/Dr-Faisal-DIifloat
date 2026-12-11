import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

interface HeaderProps {
  onNavigateContact: () => void;
}

const NAV_ITEMS = [
  { id: 'ventures', label: 'Ventures', href: '#ventures' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'milestones', label: 'Milestones', href: '#milestones' },
  { id: 'media', label: 'Media', href: '#media' },
];

export function Header({ onNavigateContact }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('ventures');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-blue-100 bg-white/95 shadow-xs backdrop-blur-md'
          : 'border-b border-slate-100 bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line editorial wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#0b1528] transition-colors hover:text-blue-600 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Faisal Orakzai
        </a>

        {/* Zone 2: Clean unboxed single-line navigation links with animated underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveNav(item.id)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive ? 'text-blue-700 font-semibold' : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-blue-600"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateContact}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-blue-600"
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleMobileNav(item.href)}
                className="flex w-full items-center justify-between py-2.5 text-left text-sm font-medium text-slate-700 hover:text-blue-600 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateContact();
              }}
              className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              Get in Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
