import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { ASSET_DIMENSIONS, EDUCATION_TIMELINE } from '../data/portfolio';
import { PORTFOLIO_ASSETS } from '../data/assets';
import { CornerWebSvg, HeadingWebBackdrop } from './WebGraphics';

export function EducationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.55'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="education"
      className="relative scroll-mt-16 bg-[#F5F5F5] py-20 text-[#071426] sm:py-28 halftone-paper overflow-hidden"
    >
      <CornerWebSvg
        className="absolute left-0 bottom-0 h-52 w-52 -rotate-90 opacity-50"
        strokeColor="rgba(7,20,38,0.16)"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Spiderweb Motif */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b-2 border-[#071426] pb-6"
        >
          <HeadingWebBackdrop
            className="absolute -left-8 -top-10 h-36 w-52 opacity-75"
            strokeColor="rgba(230,36,41,0.22)"
          />
          <div className="relative z-10">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-accent)]">
              Chapter 04 · Education
            </p>
            <h2 className="mt-1 font-display text-5xl font-black uppercase leading-[0.94] tracking-[0.01em] text-[#071426] sm:text-6xl">
              Training Arc
            </h2>
          </div>
          <p className="relative z-10 max-w-md text-sm text-[#071426]/75 md:text-right">
            Academic progression in Computer Science—climbing higher from undergraduate fundamentals to postgraduate mastery.
          </p>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Animated Vertical Comic Timeline */}
          <div ref={containerRef} className="relative pl-8 sm:pl-14 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-3 top-2 w-[3px] bg-[#071426]/15 sm:left-5"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="absolute bottom-2 left-3 top-2 w-[3px] bg-[var(--theme-accent)] sm:left-5"
            />

            <div className="flex flex-col gap-8">
              {EDUCATION_TIMELINE.map((entry, idx) => {
                const isRed = entry.accent === 'red';
                return (
                  <motion.article
                    key={entry.id}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute -left-[29px] top-7 flex h-6 w-6 rotate-45 items-center justify-center border-2 border-[#071426] sm:-left-[45px] sm:h-7 sm:w-7 ${
                        isRed ? 'bg-[var(--theme-accent)]' : 'bg-[var(--theme-secondary)]'
                      }`}
                    >
                      <span className="h-2 w-2 bg-[#F5F5F5]" />
                    </div>

                    <div
                      className={`border-2 border-[#071426] bg-[#FFFFFF] p-6 sm:p-8 ${
                        isRed ? 'comic-shadow-red' : 'comic-shadow-blue'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#071426]/12 pb-3">
                        <span
                          className={`font-mono text-xs font-semibold tracking-[0.12em] uppercase ${
                            isRed ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-secondary)]'
                          }`}
                        >
                          {entry.issueNumber} · {entry.phase}
                        </span>
                        <span className="font-mono text-sm font-semibold tabular-nums text-[#071426]">
                          {entry.period}
                        </span>
                      </div>

                      <div className="mt-5 flex items-start gap-4">
                        <div
                          className={`hidden h-12 w-12 shrink-0 items-center justify-center border-2 border-[#071426] text-[#F5F5F5] sm:flex ${
                            isRed ? 'bg-[#071426]' : 'bg-[var(--theme-secondary)]'
                          }`}
                        >
                          <GraduationCap className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-display text-3xl font-black uppercase leading-none text-[#071426] sm:text-4xl">
                            {entry.degree}
                          </h3>
                          <p className="mt-2 text-base font-semibold text-[#071426]/80">
                            {entry.institution}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Climbing Skyscraper Visual Companion Panel */}
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-sm border-4 border-[#071426] bg-[#111318] comic-shadow-ink overflow-hidden lg:col-span-5"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              {!imgFailed ? (
                <img
                  src={PORTFOLIO_ASSETS.spiderClimbing}
                  width={ASSET_DIMENSIONS.spiderClimbing.width}
                  height={ASSET_DIMENSIONS.spiderClimbing.height}
                  loading="lazy"
                  decoding="async"
                  alt="Original comic-book illustration of a red-and-blue masked superhero scaling a skyscraper glass facade"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-bottom transition-transform duration-500 hover:scale-[1.03]"
                />
              ) : (
                <div className="h-full w-full bg-[#071426] halftone-dark" />
              )}
              <figcaption className="absolute inset-x-3 bottom-3 border-2 border-[#071426] bg-[#F5F5F5] px-3.5 py-2 text-[#071426] comic-shadow-red">
                <p className="font-display text-xl font-black uppercase leading-none">
                  Always Climbing Higher
                </p>
                <p className="mt-1 font-mono text-[11px] font-semibold text-[var(--theme-secondary)]">
                  2023 – Present · Computer Science
                </p>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
