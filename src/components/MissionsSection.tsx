import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Crosshair } from 'lucide-react';
import { ASSET_DIMENSIONS, MISSIONS, type Mission } from '../data/portfolio';
import { PORTFOLIO_ASSETS } from '../data/assets';
import { HeadingWebBackdrop } from './WebGraphics';

interface MissionsSectionProps {
  onSelectMission: (mission: Mission, event: React.MouseEvent<HTMLButtonElement>) => void;
}

export function MissionsSection({ onSelectMission }: MissionsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="missions"
      className="relative scroll-mt-16 bg-[var(--theme-surface)] py-20 text-[#F5F5F5] sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Spiderweb Backdrop */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b-2 border-[#F5F5F5]/15 pb-6"
        >
          <HeadingWebBackdrop
            className="absolute -left-8 -top-10 h-36 w-52 opacity-75"
            strokeColor="rgba(230,36,41,0.3)"
          />
          <div className="relative z-10">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-accent)]">
              Chapter 03 · Featured Projects
            </p>
            <h2 className="mt-1 font-display text-5xl font-black uppercase leading-[0.94] tracking-[0.01em] text-[#F5F5F5] sm:text-6xl">
              Missions
            </h2>
          </div>
          <p className="relative z-10 max-w-md text-sm text-[#F5F5F5]/75 md:text-right">
            Select a mission dossier to open the full comic briefing panel, highlights, and technology stack.
          </p>
        </motion.div>

        {/* Mission Briefing Spreads */}
        <div className="flex flex-col gap-12">
          {MISSIONS.map((mission, index) => {
            const isRed = mission.accent === 'red';
            const reverse = index % 2 === 1;

            return (
              <motion.article
                key={mission.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`group grid items-stretch border-2 border-[#071426] bg-[var(--theme-canvas)] overflow-hidden transition-all duration-200 hover:-translate-y-1 lg:grid-cols-12 ${
                  isRed
                    ? 'comic-shadow-red hover:border-[var(--theme-accent)]'
                    : 'comic-shadow-blue hover:border-[var(--theme-secondary)]'
                }`}
              >
                {/* Interactive Artwork Button Panel */}
                <button
                  type="button"
                  onClick={(event) => onSelectMission(mission, event)}
                  aria-label={`Open ${mission.title} mission briefing`}
                  className={`relative aspect-[16/9] overflow-hidden bg-[var(--theme-surface)] text-left cursor-pointer lg:col-span-6 lg:aspect-auto ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  {!failedImages[mission.id] ? (
                    <img
                      src={PORTFOLIO_ASSETS[mission.imageKey]}
                      width={ASSET_DIMENSIONS[mission.imageKey].width}
                      height={ASSET_DIMENSIONS[mission.imageKey].height}
                      loading="lazy"
                      decoding="async"
                      alt={mission.imageAlt}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [mission.id]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.05] group-hover:-rotate-[1deg]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[var(--theme-canvas)] p-8 text-center halftone-dark">
                      <p className="font-display text-4xl font-black uppercase text-[#F5F5F5]">
                        {mission.issueCode}
                      </p>
                    </div>
                  )}

                  {/* Comic Halftone Hover Sheen */}
                  <div className="pointer-events-none absolute inset-0 halftone-red opacity-0 transition-opacity duration-300 group-hover:opacity-65" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/70 via-transparent to-transparent pointer-events-none" />

                  {/* Web-Shooting Target Icon appearing on Hover */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center border-2 border-[#071426] text-[#F5F5F5] opacity-0 transition-all duration-200 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 ${
                      isRed ? 'bg-[var(--theme-accent)]' : 'bg-[var(--theme-secondary)]'
                    }`}
                  >
                    <Crosshair className="h-5 w-5" />
                  </span>

                  <span
                    aria-hidden="true"
                    className={`absolute bottom-4 right-5 text-4xl sm:text-5xl select-none ${
                      isRed ? 'comic-sfx' : 'comic-sfx-blue'
                    } text-[#F5F5F5] -rotate-6`}
                  >
                    {mission.sfx}
                  </span>
                </button>

                {/* Briefing Copy Panel */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 halftone-dark ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] uppercase">
                      <span
                        className={
                          isRed
                            ? 'text-[var(--theme-accent)]'
                            : 'text-[var(--theme-secondary-bright)]'
                        }
                      >
                        {mission.issueCode}
                      </span>
                      <span className="text-[#F5F5F5]/40" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#F5F5F5]/80">
                        {mission.technologies.join(' · ')}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-4xl font-black uppercase leading-[0.96] tracking-[0.01em] text-[#F5F5F5] sm:text-5xl">
                      {mission.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#F5F5F5]/70">
                      {mission.subtitle}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-[#F5F5F5]/12 pt-6 text-sm leading-relaxed text-[#F5F5F5]/90 sm:text-base">
                      {mission.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-2 w-2 shrink-0 rotate-45 ${
                              isRed
                                ? 'bg-[var(--theme-accent)]'
                                : 'bg-[var(--theme-secondary)]'
                            }`}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#F5F5F5]/12 pt-6">
                    <button
                      type="button"
                      onClick={(event) => onSelectMission(mission, event)}
                      className={`inline-flex min-h-[46px] items-center gap-2 border-2 border-[#071426] px-6 py-2.5 font-display text-xl font-extrabold tracking-[0.08em] uppercase text-[#F5F5F5] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 ${
                        isRed
                          ? 'bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)]'
                          : 'bg-[var(--theme-secondary)] hover:brightness-110'
                      }`}
                    >
                      <span>View Mission Briefing</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <span className="text-xs text-[#F5F5F5]/60">
                      No public demo URL published yet
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
