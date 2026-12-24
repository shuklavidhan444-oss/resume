import { ABOUT_CONTENT } from '../data/portfolio';
import { LineReveal, Reveal } from './MotionPrimitives';

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-ivory/[0.08] bg-obsidian py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Editorial Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-brass sm:text-[11px]">
                {ABOUT_CONTENT.eyebrow}
              </p>
            </Reveal>

            <h2 className="font-serif text-[clamp(2.25rem,4.4vw,3.9rem)] font-light leading-[1.04] tracking-[-0.02em] text-ivory">
              <LineReveal>{ABOUT_CONTENT.headlineLine1}</LineReveal>
              <LineReveal delay={0.08} className="italic text-ivory/90">
                {ABOUT_CONTENT.headlineLine2}
              </LineReveal>
            </h2>

            <Reveal delay={0.14}>
              <p className="mt-8 max-w-2xl font-sans text-[15px] font-light leading-[1.85] text-muted sm:text-base">
                {ABOUT_CONTENT.description}
              </p>
            </Reveal>

            {/* Minimal Monograph Details */}
            <Reveal delay={0.2}>
              <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-ivory/[0.08] pt-8 sm:grid-cols-3">
                {ABOUT_CONTENT.details.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                      {item.label}
                    </dt>
                    <dd className="mt-2 font-sans text-[13px] font-light leading-relaxed text-ivory/90">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Quiet Portrait / BTS Frame */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden bg-surface">
                {ABOUT_CONTENT.portraitImage ? (
                  <img
                    src={ABOUT_CONTENT.portraitImage}
                    alt={ABOUT_CONTENT.portraitAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center grayscale-[15%] contrast-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center border border-ivory/[0.08] px-8 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
                      Portrait / Still
                    </span>
                    <p className="mt-3 max-w-[210px] font-sans text-xs font-light leading-[1.7] text-muted">
                      Optional 4:5 frame for your portrait or workspace still. Add{' '}
                      <code className="font-mono text-[10px] text-ivory/75">
                        portraitImage
                      </code>{' '}
                      in{' '}
                      <code className="font-mono text-[10px] text-ivory/75">
                        portfolio.ts
                      </code>
                      .
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
