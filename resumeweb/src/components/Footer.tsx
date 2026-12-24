import { ArrowUp } from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-ivory/[0.08] bg-obsidian">
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-5 px-6 py-10 sm:flex-row sm:items-center sm:px-10 lg:px-14">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ivory/90">
            © {year} {SITE_PROFILE.name}
          </span>
          <span className="hidden text-ivory/20 sm:inline">—</span>
          <span className="font-sans text-xs font-light text-muted">
            {SITE_PROFILE.role} · {SITE_PROFILE.location}
          </span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-ivory"
        >
          <span>Top</span>
          <ArrowUp className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
