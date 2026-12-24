import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { CONTACT_CONTENT, SITE_PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { CINEMA_EASE, LineReveal, Reveal } from './MotionPrimitives';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [region, setRegion] = useState('');
  const [projectType, setProjectType] = useState('Cinematic Video Editing');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setNotice(`Copy address: ${SITE_PROFILE.email}`);
      setTimeout(() => setNotice(''), 3000);
    }
  };

  const handleMailtoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Project Inquiry] ${projectType}${senderName ? ` — ${senderName}` : ''}`
    );
    const regionLine = region ? `\nLocation / Time Zone: ${region}` : '';
    const body = encodeURIComponent(
      `Hi ${SITE_PROFILE.name},\n\nProject Focus: ${projectType}${regionLine}\n\n${message || 'I would love to discuss a visual storytelling project.'}\n\nBest,\n${senderName || '[Your Name]'}`
    );
    window.location.href = `mailto:${SITE_PROFILE.email}?subject=${subject}&body=${body}`;
    setNotice('Opening your email client with this project brief.');
    setTimeout(() => setNotice(''), 3500);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-ivory/[0.08] bg-obsidian py-28 sm:py-36 lg:py-40"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-3xl">
          <Reveal>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-brass sm:text-[11px]">
              {CONTACT_CONTENT.eyebrow} · {SITE_PROFILE.availability}
            </p>
          </Reveal>

          <h2 className="font-serif text-[clamp(2.5rem,5.4vw,4.7rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory">
            <LineReveal>{CONTACT_CONTENT.headline}</LineReveal>
          </h2>

          <Reveal delay={0.1}>
            <p className="mt-5 font-serif text-xl font-light italic text-muted sm:text-2xl">
              {CONTACT_CONTENT.description}
            </p>
          </Reveal>

          {/* Calm Primary Actions */}
          <Reveal delay={0.16}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="inline-flex items-center justify-center bg-ivory px-6 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-brass"
              >
                {CONTACT_CONTENT.primaryButtonLabel}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 py-2 font-mono text-[11px] tracking-[0.06em] text-ivory/85 transition-colors duration-300 hover:text-brass"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 stroke-[1.5] text-brass" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 stroke-[1.5] text-muted" />
                    <span>{SITE_PROFILE.email}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setComposerOpen((prev) => !prev)}
                className="editorial-link py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-ivory"
              >
                {composerOpen ? 'Hide brief' : 'Write a brief'}
              </button>
            </div>
          </Reveal>

          {/* Subtle Flat Notification Toast */}
          <AnimatePresence>
            {notice && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25, ease: CINEMA_EASE }}
                className="fixed bottom-6 left-1/2 z-[90] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 border border-ivory/15 bg-surface px-5 py-3 text-center font-mono text-[10px] tracking-[0.14em] text-ivory/90"
              >
                {notice}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Expandable Minimal Brief Composer */}
          <AnimatePresence>
            {composerOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: CINEMA_EASE }}
                onSubmit={handleMailtoSubmit}
                className="mt-10 w-full max-w-2xl overflow-hidden"
              >
                <div className="border-t border-b border-ivory/[0.12] py-8">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                      Project Brief
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-dim">
                      Opens your email client
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                        Name / Studio
                      </span>
                      <input
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Name or company"
                        className="border-b border-ivory/20 bg-transparent py-2 font-sans text-sm text-ivory placeholder:text-dim focus:border-brass focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                        Country / Time Zone
                      </span>
                      <input
                        type="text"
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        placeholder="e.g. UK · GMT"
                        className="border-b border-ivory/20 bg-transparent py-2 font-sans text-sm text-ivory placeholder:text-dim focus:border-brass focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                        Project Focus
                      </span>
                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="border-b border-ivory/20 bg-obsidian py-2 font-sans text-sm text-ivory focus:border-brass focus:outline-none"
                      >
                        <option value="Cinematic Video Editing">Cinematic Video Editing</option>
                        <option value="Automotive & Motorcycle Edit">Automotive &amp; Motorcycle Edit</option>
                        <option value="Nature Film">Nature Film</option>
                        <option value="Documentary & Visual Storytelling">Documentary &amp; Visual Storytelling</option>
                        <option value="Creative Experiment / Other">Creative Experiment / Other</option>
                      </select>
                    </label>
                  </div>

                  <label className="mt-6 flex flex-col gap-2">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                      Project Details
                    </span>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Footage details, mood, music direction, or timeline..."
                      className="resize-none border-b border-ivory/20 bg-transparent py-2 font-sans text-sm text-ivory placeholder:text-dim focus:border-brass focus:outline-none"
                    />
                  </label>

                  <div className="mt-7 flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-ivory px-5 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-brass"
                    >
                      <Send className="h-3 w-3 stroke-[1.5]" />
                      <span>Compose Email</span>
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <Reveal delay={0.2}>
            <p className="mt-10 max-w-xl font-sans text-xs font-light leading-[1.75] text-dim">
              {CONTACT_CONTENT.secondaryNote}
            </p>
          </Reveal>
        </div>

        {/* Clean Horizontal Hairline Social Row */}
        <Reveal delay={0.24}>
          <div className="mt-20 grid grid-cols-1 gap-x-10 border-t border-ivory/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_LINKS.map((link) => {
              const hasHref = Boolean(link.href.trim());
              const isExternal = link.href.startsWith('http');

              const content = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-ivory">
                        {link.label}
                      </span>
                      {link.isPlaceholder && (
                        <span className="font-mono text-[9px] text-dim">
                          Editable
                        </span>
                      )}
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 stroke-[1.5] text-dim transition-colors duration-300 group-hover:text-brass" />
                  </div>
                  <div className="mt-3 min-w-0">
                    <span className="block break-words font-serif text-xl font-light text-ivory transition-colors duration-300 group-hover:text-brass sm:text-[1.35rem]">
                      {link.handle}
                    </span>
                  </div>
                </>
              );

              if (hasHref) {
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group flex flex-col justify-between border-b border-ivory/[0.08] py-7"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    setNotice(
                      `Add your ${link.label} URL inside SOCIAL_LINKS in src/data/portfolio.ts`
                    );
                    setTimeout(() => setNotice(''), 3500);
                  }}
                  className="group flex flex-col justify-between border-b border-ivory/[0.08] py-7 text-left"
                >
                  {content}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
