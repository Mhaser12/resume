import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { DEVELOPER_PROFILE, NAV_LINKS } from '../data/portfolio';
import { SpiderEmblemSvg } from './WebGraphics';

export function Footer({ onReplayIntro }: { onReplayIntro: () => void }) {
  return (
    <footer className="border-t border-[#F5F5F5]/12 bg-[var(--theme-canvas)] pt-10 pb-24 sm:pb-16 text-[#F5F5F5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center sm:items-start">
            <p className="inline-flex items-center gap-2 font-display text-2xl font-black tracking-[0.06em] uppercase text-[#F5F5F5]">
              <SpiderEmblemSvg
                className="h-5 w-5"
                bodyColor="#F5F5F5"
                accentColor="var(--theme-accent)"
              />
              <span>{DEVELOPER_PROFILE.projectName}</span>
            </p>
            <p className="mt-0.5 text-xs text-[#F5F5F5]/65">
              {DEVELOPER_PROFILE.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#F5F5F5]/75"
          >
            <a href="#top" className="hover:text-[var(--theme-accent)] transition-colors">
              Top
            </a>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[var(--theme-accent)] transition-colors"
              >
                {link.shortLabel}
              </a>
            ))}
            <a href="#contact" className="hover:text-[var(--theme-accent)] transition-colors">
              Contact
            </a>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1 text-[#5aa9e6] hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Replay Intro</span>
            </button>
          </nav>

          <p className="font-mono text-xs text-[#F5F5F5]/60">
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.name}
          </p>
        </div>

        {/* Hidden Rooftop Easter Egg Message revealed when scrolling to the bottom */}
        <motion.div
          data-testid="rooftop-secret"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 border-t border-[#F5F5F5]/10 pt-6 text-center"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--theme-accent)]">
            Hidden Rooftop Note
          </p>
          <p className="mt-1 font-display text-2xl font-black uppercase tracking-[0.05em] text-[#F5F5F5]/90 sm:text-3xl">
            No matter how many bugs you face, keep building.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
