import { SKILLS, SOFTWARE_LIST } from '../data/portfolio';
import { LineReveal, Reveal } from './MotionPrimitives';

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-ivory/[0.08] bg-obsidian py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.26em] text-brass sm:text-[11px]">
                Capabilities
              </p>
            </Reveal>

            <h2 className="font-serif text-[clamp(2.35rem,4.6vw,4rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory">
              <LineReveal>Craft &amp;</LineReveal>
              <LineReveal delay={0.08} className="italic text-ivory/90">
                creative focus.
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.12} className="max-w-sm lg:text-right">
            <p className="font-sans text-sm font-light leading-[1.7] text-muted">
              Story-first editing, pacing, and sound tailored for filmmakers, creators,
              studios, and creative agencies worldwide.
            </p>
          </Reveal>
        </div>

        {/* Open Hairline-Separated Capabilities List (no boxed cards) */}
        <div className="mt-16 grid grid-cols-1 gap-x-12 border-t border-ivory/[0.08] md:grid-cols-2 lg:gap-x-16">
          {SKILLS.map((skill, idx) => (
            <Reveal
              key={skill.index}
              delay={(idx % 2) * 0.04}
              className="flex items-baseline gap-6 border-b border-ivory/[0.08] py-8"
            >
              <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-dim">
                {skill.index}
              </span>
              <div>
                <h3 className="font-serif text-[1.55rem] font-normal leading-[1.2] text-ivory sm:text-[1.7rem]">
                  {skill.name}
                </h3>
                <p className="mt-2 max-w-md font-sans text-[13px] font-light leading-[1.7] text-muted">
                  {skill.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Understated Software & Workflow Row (no dashboard boxes) */}
        <Reveal delay={0.1}>
          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-ivory/[0.08] pt-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass sm:text-[11px]">
                Software &amp; Workflow
              </p>
              <h3 className="mt-3 font-serif text-3xl font-light text-ivory">
                Primary editing suite.
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-12 lg:col-span-8">
              {SOFTWARE_LIST.map((tool) => (
                <div
                  key={tool.id}
                  className={tool.isPlaceholder ? 'sm:col-span-5' : 'sm:col-span-7'}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                    {tool.slotLabel}
                  </p>
                  <p
                    className={
                      tool.isPlaceholder
                        ? 'mt-3 font-sans text-sm font-normal text-ivory/75'
                        : 'mt-2 font-serif text-4xl font-light tracking-[-0.01em] text-ivory'
                    }
                  >
                    {tool.name}
                  </p>
                  <p className="mt-2.5 max-w-md font-sans text-[13px] font-light leading-[1.7] text-muted">
                    {tool.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
