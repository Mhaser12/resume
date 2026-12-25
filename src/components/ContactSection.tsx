import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { ASSET_DIMENSIONS, DEVELOPER_PROFILE } from '../data/portfolio';
import { PORTFOLIO_ASSETS } from '../data/assets';
import {
  buildMailtoHref,
  validateContactDraft,
  type ContactDraftInput,
} from '../utils/portfolioLogic';
import { CornerWebSvg } from './WebGraphics';

interface ContactSectionProps {
  onOpenResume: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onShowPlaceholderNotice: (platform: 'LinkedIn' | 'GitHub') => void;
  onWebShot: (event: React.MouseEvent<HTMLElement>, sfx?: string) => void;
}

export function ContactSection({
  onOpenResume,
  onShowPlaceholderNotice,
  onWebShot,
}: ContactSectionProps) {
  const [bgFailed, setBgFailed] = useState(false);
  const [finaleFailed, setFinaleFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState<ContactDraftInput>({
    senderName: '',
    senderEmail: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactDraftInput, string>>>({});
  const [draftReadyHref, setDraftReadyHref] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async (event: React.MouseEvent<HTMLButtonElement>) => {
    onWebShot(event, 'SNAP!');
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactDraft(draft);
    setErrors(result.errors);
    if (!result.valid) {
      setDraftReadyHref(null);
      const firstErrorField =
        (result.errors.senderName && 'contact-name') ||
        (result.errors.senderEmail && 'contact-email') ||
        (result.errors.subject && 'contact-subject') ||
        (result.errors.message && 'contact-message');
      if (firstErrorField) {
        document.getElementById(firstErrorField)?.focus();
      }
      return;
    }
    const href = buildMailtoHref(draft);
    setDraftReadyHref(href);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-hidden bg-[var(--theme-canvas)] py-20 text-[#F5F5F5] sm:py-28 border-t-4 border-[var(--theme-accent)]"
    >
      {/* Dramatic Rooftop Silhouette Splash Backdrop */}
      <div className="absolute inset-0" aria-hidden="true">
        {!bgFailed ? (
          <img
            src={PORTFOLIO_ASSETS.contactSkyline}
            width={ASSET_DIMENSIONS.contactSkyline.width}
            height={ASSET_DIMENSIONS.contactSkyline.height}
            loading="lazy"
            decoding="async"
            alt=""
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover object-center opacity-60"
          />
        ) : (
          <div className="h-full w-full bg-[var(--theme-canvas)] halftone-red" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#071426]/82 via-[#071426]/78 to-[#071426]/95" />
      </div>

      <CornerWebSvg
        className="absolute right-0 top-0 h-56 w-56 scale-x-[-1] opacity-65"
        strokeColor="rgba(230,36,41,0.45)"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-accent)]">
            Final Issue · Join The Mission
          </p>
          <h2 className="mx-auto mt-2 max-w-3xl font-display text-[clamp(2.8rem,6vw,5.4rem)] font-black uppercase leading-[0.92] tracking-[0.01em] text-[#F5F5F5] [text-wrap:balance] drop-shadow-[4px_4px_0px_#071426]">
            Ready to Build Something <span className="text-[var(--theme-accent)]">Amazing?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#F5F5F5]/85">
            Available for entry-level Web Developer and Data Analyst opportunities. Reach out directly or prepare an email draft below.
          </p>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Direct Channels Comic Card */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between border-2 border-[#071426] bg-[var(--theme-surface)]/95 p-6 sm:p-8 comic-shadow-red lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--theme-accent)]">
                  Direct Email
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${DEVELOPER_PROFILE.email}`}
                    className="inline-flex items-center gap-2 font-mono text-base font-semibold text-[#F5F5F5] underline decoration-[var(--theme-accent)] decoration-2 underline-offset-4 hover:text-[var(--theme-accent)] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>{DEVELOPER_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#F5F5F5]/30 bg-[var(--theme-canvas)] px-3 py-1 font-mono text-xs text-[#F5F5F5] hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--theme-secondary-bright)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-[#F5F5F5]/12 pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--theme-secondary-bright)]">
                  Location
                </p>
                <p className="mt-2 flex items-center gap-2 text-base font-semibold text-[#F5F5F5]">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--theme-secondary-bright)]" aria-hidden="true" />
                  <span>{DEVELOPER_PROFILE.location}</span>
                </p>
              </div>

              <div className="border-t border-[#F5F5F5]/12 pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F5F5F5]/65">
                  Profiles (Placeholders)
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onShowPlaceholderNotice('LinkedIn')}
                    className="inline-flex min-h-[42px] items-center gap-2 border-2 border-[#F5F5F5]/25 bg-[var(--theme-canvas)] px-4 py-2 text-sm font-semibold text-[#F5F5F5] hover:border-[var(--theme-secondary)] transition-colors cursor-pointer"
                  >
                    <Linkedin className="h-4 w-4 text-[var(--theme-secondary-bright)]" aria-hidden="true" />
                    <span>LinkedIn (Soon)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onShowPlaceholderNotice('GitHub')}
                    className="inline-flex min-h-[42px] items-center gap-2 border-2 border-[#F5F5F5]/25 bg-[var(--theme-canvas)] px-4 py-2 text-sm font-semibold text-[#F5F5F5] hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
                  >
                    <Github className="h-4 w-4 text-[#F5F5F5]" aria-hidden="true" />
                    <span>GitHub (Soon)</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#F5F5F5]/12 pt-6">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 border-2 border-[#071426] bg-[#F5F5F5] px-5 py-3 font-display text-xl font-black tracking-[0.08em] uppercase text-[#071426] comic-shadow-blue hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
              <p className="mt-2 text-center font-mono text-[11px] text-[#F5F5F5]/60">
                Includes labelled summary placeholder until PDF is uploaded.
              </p>
            </div>
          </motion.div>

          {/* Interactive Message Draft Composer */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="border-2 border-[#071426] bg-[#F5F5F5] p-6 sm:p-8 text-[#071426] comic-shadow-blue lg:col-span-7"
          >
            <div className="mb-5 border-b border-[#071426]/15 pb-3">
              <h3 className="font-display text-3xl font-black uppercase leading-none text-[#071426]">
                Send a Signal
              </h3>
              <p className="mt-1 text-xs text-[#071426]/70">
                Validates your message and prepares an email draft addressed to {DEVELOPER_PROFILE.email}.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#071426]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.senderName)}
                  aria-describedby={errors.senderName ? 'contact-name-error' : undefined}
                  value={draft.senderName}
                  onChange={(event) => {
                    setDraft((prev) => ({ ...prev, senderName: event.target.value }));
                    setErrors((prev) => ({ ...prev, senderName: undefined }));
                  }}
                  placeholder="Hiring Manager / Team"
                  className="mt-1.5 w-full border-2 border-[#071426] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-[#071426]/45 focus:border-[var(--theme-accent)] focus:outline-none"
                />
                {errors.senderName && (
                  <p id="contact-name-error" className="mt-1 text-xs font-semibold text-[#c41d22]" role="alert">
                    {errors.senderName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#071426]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.senderEmail)}
                  aria-describedby={errors.senderEmail ? 'contact-email-error' : undefined}
                  value={draft.senderEmail}
                  onChange={(event) => {
                    setDraft((prev) => ({ ...prev, senderEmail: event.target.value }));
                    setErrors((prev) => ({ ...prev, senderEmail: undefined }));
                  }}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full border-2 border-[#071426] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-[#071426]/45 focus:border-[var(--theme-accent)] focus:outline-none"
                />
                {errors.senderEmail && (
                  <p id="contact-email-error" className="mt-1 text-xs font-semibold text-[#c41d22]" role="alert">
                    {errors.senderEmail}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#071426]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                value={draft.subject}
                onChange={(event) => {
                  setDraft((prev) => ({ ...prev, subject: event.target.value }));
                  setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="Web Developer or Data Analyst Opportunity"
                className="mt-1.5 w-full border-2 border-[#071426] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-[#071426]/45 focus:border-[var(--theme-accent)] focus:outline-none"
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1 text-xs font-semibold text-[#c41d22]" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#071426]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                value={draft.message}
                onChange={(event) => {
                  setDraft((prev) => ({ ...prev, message: event.target.value }));
                  setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell me about the role, project, or team..."
                className="mt-1.5 w-full resize-y border-2 border-[#071426] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-[#071426]/45 focus:border-[var(--theme-accent)] focus:outline-none"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1 text-xs font-semibold text-[#c41d22]" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center gap-2 border-2 border-[#071426] bg-[var(--theme-accent)] px-6 py-2.5 font-display text-xl font-extrabold tracking-[0.08em] uppercase text-[#F5F5F5] comic-shadow-ink hover:-translate-y-0.5 hover:bg-[var(--theme-accent-hover)] transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Prepare Email Draft</span>
              </button>

              {draftReadyHref && (
                <a
                  href={draftReadyHref}
                  className="inline-flex min-h-[46px] items-center gap-2 border-2 border-[#071426] bg-[var(--theme-secondary)] px-5 py-2.5 text-sm font-semibold text-[#F5F5F5] hover:brightness-110 transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>
              )}
            </div>

            {draftReadyHref && (
              <p className="mt-3 text-xs font-semibold text-[var(--theme-secondary)]" role="status">
                Draft validated and ready. Click &ldquo;Open in Email App&rdquo; to launch your mail client.
              </p>
            )}
          </motion.form>
        </div>

        {/* Large Superhero Finale Splash Panel Near Footer */}
        {!finaleFailed && (
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-16 border-4 border-[#071426] bg-[#111318] comic-shadow-red overflow-hidden"
          >
            <div className="relative h-56 sm:h-72 md:h-80 w-full overflow-hidden">
              <img
                src={PORTFOLIO_ASSETS.heroSkyline}
                width={ASSET_DIMENSIONS.heroSkyline.width}
                height={ASSET_DIMENSIONS.heroSkyline.height}
                loading="lazy"
                decoding="async"
                alt="Dramatic graphic-novel finale illustration of a web-swinging superhero silhouette soaring across a glowing night skyline"
                onError={() => setFinaleFailed(true)}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/88 via-[#071426]/40 to-transparent pointer-events-none" />
              <figcaption className="absolute bottom-5 left-6 max-w-md sm:bottom-8 sm:left-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--theme-accent)]">
                  To Be Continued...
                </p>
                <p className="mt-1 font-display text-4xl font-black uppercase leading-none text-[#F5F5F5] sm:text-5xl">
                  {DEVELOPER_PROFILE.tagline}
                </p>
              </figcaption>
            </div>
          </motion.figure>
        )}
      </div>
    </section>
  );
}
