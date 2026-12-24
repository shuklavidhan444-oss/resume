import { motion } from 'framer-motion';
import { HERO_CONTENT, SITE_PROFILE } from '../data/portfolio';
import { CINEMA_EASE } from './MotionPrimitives';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-obsidian"
    >
      {/* Natural, unobstructed background film frame with calm fade vignette */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: CINEMA_EASE }}
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        {HERO_CONTENT.backgroundVideoSrc ? (
          <video
            src={HERO_CONTENT.backgroundVideoSrc}
            poster={HERO_CONTENT.backgroundImage}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover object-center opacity-55"
          />
        ) : (
          <img
            src={HERO_CONTENT.backgroundImage}
            alt={HERO_CONTENT.backgroundImageAlt}
            className="h-full w-full object-cover object-center opacity-60"
            loading="eager"
            decoding="async"
          />
        )}

        {/* Quiet, flat directional dark masks for crisp legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/65" />
      </motion.div>

      {/* Top Spacer */}
      <div className="h-24 shrink-0" aria-hidden="true" />

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-6 py-12 sm:px-10 lg:px-14">
        <div className="max-w-4xl">
          {/* Role Intro */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: CINEMA_EASE }}
            className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted sm:text-[11px]"
          >
            {HERO_CONTENT.eyebrow}
          </motion.p>

          {/* Poised Editorial Headline */}
          <h1 className="mt-6 font-serif text-[clamp(3rem,7.2vw,6.4rem)] font-light leading-[0.98] tracking-[-0.02em] text-ivory">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: '102%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.18, ease: CINEMA_EASE }}
              >
                {HERO_CONTENT.headlineLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block italic text-ivory/90"
                initial={{ y: '102%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.3, ease: CINEMA_EASE }}
              >
                {HERO_CONTENT.headlineLine2}
              </motion.span>
            </span>
          </h1>

          {/* Supporting Line */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: CINEMA_EASE }}
            className="mt-7 max-w-lg font-sans text-[15px] font-light leading-[1.7] text-muted sm:text-base"
          >
            {HERO_CONTENT.description}
          </motion.p>

          {/* Restrained Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: CINEMA_EASE }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <a
              href="#work"
              className="inline-flex items-center justify-center bg-ivory px-6 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-brass"
            >
              {HERO_CONTENT.primaryCta}
            </a>

            <a
              href="#contact"
              className="editorial-link py-2 font-sans text-[11px] uppercase tracking-[0.2em] text-ivory/85 transition-colors duration-300 hover:text-brass"
            >
              {HERO_CONTENT.secondaryCta}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Calm Bottom Metadata Bar & Scroll Line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.72, ease: CINEMA_EASE }}
        className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-4 px-6 pb-9 pt-4 sm:flex-row sm:items-end sm:px-10 lg:px-14"
      >
        <a
          href="#work"
          aria-label="Scroll to selected work"
          className="group inline-flex items-center gap-3 text-muted transition-colors duration-300 hover:text-ivory"
        >
          <span className="h-8 w-px bg-ivory/25 transition-colors duration-300 group-hover:bg-brass" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
            Scroll
          </span>
        </a>

        <p className="font-sans text-xs font-light tracking-wide text-muted">
          <span
            aria-hidden="true"
            className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-brass/80 align-middle"
          />
          {SITE_PROFILE.availability}
        </p>
      </motion.div>
    </section>
  );
}
