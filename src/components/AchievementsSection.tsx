import { motion } from 'framer-motion';
import { Award, Medal } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { HeadingWebBackdrop, SpiderEmblemSvg } from './WebGraphics';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative scroll-mt-16 bg-[var(--theme-canvas)] py-20 text-[#F5F5F5] sm:py-28 halftone-dark overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Spiderweb Motif */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b-2 border-[#F5F5F5]/15 pb-6"
        >
          <HeadingWebBackdrop
            className="absolute -left-8 -top-10 h-36 w-52 opacity-75"
            strokeColor="rgba(23,105,170,0.42)"
          />
          <div className="relative z-10">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-accent)]">
              Chapter 05 · Achievements &amp; Certification
            </p>
            <h2 className="mt-1 font-display text-5xl font-black uppercase leading-[0.94] tracking-[0.01em] text-[#F5F5F5] sm:text-6xl">
              Hall of Heroes
            </h2>
          </div>
          <p className="relative z-10 max-w-md text-sm text-[#F5F5F5]/75 md:text-right">
            Collectible honors highlighting continuous learning in full-stack development and competitive athletics.
          </p>
        </motion.div>

        {/* Collectible Achievement Plaques */}
        <div className="grid gap-8 md:grid-cols-2">
          {ACHIEVEMENTS.map((entry, idx) => {
            const isRed = entry.accent === 'red';
            const Icon = entry.kind === 'Certification' ? Award : Medal;

            return (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative overflow-hidden border-2 border-[#071426] bg-[var(--theme-surface)] p-7 sm:p-9 transition-transform duration-200 hover:-translate-y-1.5 ${
                  isRed ? 'comic-shadow-red' : 'comic-shadow-blue'
                }`}
              >
                {/* Foil sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-full bg-gradient-to-tr from-transparent via-[#F5F5F5]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                />

                {/* Subtle Spider Emblem Collector Stamp */}
                <SpiderEmblemSvg
                  className="pointer-events-none absolute -bottom-5 -right-5 h-32 w-32 opacity-[0.08] transition-transform duration-300 group-hover:scale-110"
                  bodyColor="#F5F5F5"
                  accentColor={isRed ? '#E62429' : '#1769AA'}
                />

                <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div
                    className={`flex h-20 w-20 shrink-0 items-center justify-center border-2 border-[#F5F5F5] text-[#F5F5F5] transition-transform duration-200 group-hover:rotate-3 ${
                      isRed ? 'bg-[var(--theme-accent)]' : 'bg-[var(--theme-secondary)]'
                    }`}
                  >
                    <Icon className="h-9 w-9" aria-hidden="true" />
                  </div>

                  <div className="flex-1">
                    <p
                      className={`font-mono text-xs font-semibold tracking-[0.12em] uppercase ${
                        isRed
                          ? 'text-[var(--theme-accent)]'
                          : 'text-[var(--theme-secondary-bright)]'
                      }`}
                    >
                      {entry.badgeCode} · {entry.kind}
                    </p>

                    <h3 className="mt-2 font-display text-3xl font-black uppercase leading-[1.02] text-[#F5F5F5] sm:text-4xl">
                      {entry.title}
                    </h3>

                    <p className="mt-3 text-base font-semibold text-[#F5F5F5]/90">
                      {entry.issuer}
                    </p>
                    <p className="mt-1 text-sm text-[#F5F5F5]/70">
                      {entry.detail}
                    </p>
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
