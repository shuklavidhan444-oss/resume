import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolio';
import { CINEMA_EASE } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ease-cinema ${
          scrolled
            ? 'bg-obsidian/95 border-b border-ivory/[0.08]'
            : 'bg-gradient-to-b from-obsidian/80 to-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 sm:px-10 lg:px-14"
        >
          {/* Minimal Editorial Wordmark */}
          <a
            href="#top"
            className="flex flex-col leading-none text-ivory transition-opacity duration-300 hover:opacity-80 focus-visible:outline-offset-4"
            aria-label={`${SITE_PROFILE.name} — Back to top`}
          >
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em]">
              {SITE_PROFILE.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-9 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1 font-sans text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive ? 'text-ivory' : 'text-muted hover:text-ivory'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ duration: 0.4, ease: CINEMA_EASE }}
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-ivory/60"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center text-ivory/90 transition-opacity hover:opacity-70 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5 stroke-[1.5]" /> : <Menu className="h-5 w-5 stroke-[1.5]" />}
          </button>
        </nav>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: CINEMA_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-6 pb-12 pt-28 md:hidden"
          >
            <div className="flex flex-col border-t border-ivory/10">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.04 * idx,
                    ease: CINEMA_EASE,
                  }}
                  className="group flex items-baseline justify-between border-b border-ivory/[0.08] py-6"
                >
                  <span className="font-serif text-3xl font-light text-ivory transition-colors group-hover:text-brass">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-dim">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-sans text-xs font-light text-muted">
                {SITE_PROFILE.availability}
              </span>
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="font-sans text-sm text-ivory/90 underline decoration-ivory/25 underline-offset-4"
              >
                {SITE_PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
