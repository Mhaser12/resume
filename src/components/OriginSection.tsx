import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Compass } from 'lucide-react';
import { ASSET_DIMENSIONS, DEVELOPER_PROFILE } from '../data/portfolio';
import { PORTFOLIO_ASSETS } from '../data/assets';
import { CornerWebSvg, HeadingWebBackdrop } from './WebGraphics';

export function OriginSection() {
  const [deskFailed, setDeskFailed] = useState(false);
  const [maskFailed, setMaskFailed] = useState(false);

  return (
    <section
      id="origin"
      className="relative scroll-mt-16 bg-[#F5F5F5] py-20 text-[#071426] sm:py-28 halftone-paper overflow-hidden"
    >
      <CornerWebSvg
        className="absolute right-0 top-0 h-52 w-52 scale-x-[-1] opacity-55"
        strokeColor="rgba(7,20,38,0.18)"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Chapter Header with Spiderweb Motif Behind Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b-2 border-[#071426] pb-6"
        >
          <HeadingWebBackdrop
            className="absolute -left-8 -top-10 h-36 w-52 opacity-70"
            strokeColor="rgba(230,36,41,0.22)"
          />
          <div className="relative z-10">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-accent)]">
              Chapter 01 · Origin Story
            </p>
            <h2 className="mt-1 font-display text-5xl font-black uppercase leading-[0.94] tracking-[0.01em] text-[#071426] sm:text-6xl">
              Origin Story
            </h2>
          </div>
          <p className="relative z-10 max-w-sm text-sm text-[#071426]/78 md:text-right">
            Every masked problem-solver has a dual identity: student by day, full-stack builder and data analyst by night.
          </p>
        </motion.div>

        {/* Graphic-Novel 4-Panel Dual-Identity Comic Spread */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: Panel 01 (Developer Desk) + Inset Mask Close-Up */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex-1 border-2 border-[#071426] bg-[#111318] comic-shadow-ink overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {!deskFailed ? (
                  <img
                    src={PORTFOLIO_ASSETS.originDesk}
                    width={ASSET_DIMENSIONS.originDesk.width}
                    height={ASSET_DIMENSIONS.originDesk.height}
                    loading="lazy"
                    decoding="async"
                    alt="Original comic-book illustration of a young developer coding at a dual-monitor desk overlooking a night city skyline"
                    onError={() => setDeskFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#071426] p-8 text-[#F5F5F5]">
                    <p className="font-display text-3xl font-black uppercase">Panel 01 · The Studio</p>
                  </div>
                )}

                <figcaption className="absolute left-4 top-4 max-w-[260px] border-2 border-[#071426] bg-[#F5F5F5] px-3.5 py-2 text-[#071426] comic-shadow-red">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--theme-accent)]">
                    Panel 01 · By Day &amp; Night
                  </span>
                  <p className="text-xs font-semibold leading-snug text-[#071426]">
                    Turning late-night code and raw datasets into reliable applications.
                  </p>
                </figcaption>
              </div>
            </motion.figure>

            {/* Dramatic Close-Up Superhero Mask Panel */}
            <motion.figure
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative border-2 border-[#071426] bg-[#071426] comic-shadow-red overflow-hidden"
            >
              <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                {!maskFailed ? (
                  <img
                    src={PORTFOLIO_ASSETS.spiderClimbing}
                    width={ASSET_DIMENSIONS.spiderClimbing.width}
                    height={ASSET_DIMENSIONS.spiderClimbing.height}
                    loading="lazy"
                    decoding="async"
                    alt="Dramatic close-up comic panel of the masked red-and-blue superhero's expressive lenses"
                    onError={() => setMaskFailed(true)}
                    className="h-full w-full object-cover object-[76%_35%] scale-[1.85] transition-transform duration-500 hover:scale-[1.95]"
                  />
                ) : (
                  <div className="h-full w-full bg-[#071426] halftone-dark" />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/85 via-transparent to-[#071426]/35 pointer-events-none" />
                <figcaption className="absolute bottom-3 left-4 max-w-xs border-2 border-[#071426] bg-[#E62429] px-3 py-1.5 text-[#F5F5F5]">
                  <p className="font-display text-lg font-black uppercase leading-none tracking-[0.06em]">
                    Focused. Analytical. Ready.
                  </p>
                </figcaption>
              </div>
            </motion.figure>
          </div>

          {/* Right Column: Narrative Comic Panels 02 & 03 */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <motion.article
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex-1 border-2 border-[#071426] bg-[#FFFFFF] p-6 sm:p-8 comic-shadow-blue"
            >
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#071426]/15 pb-3">
                <span className="font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[var(--theme-secondary)]">
                  Panel 02 · The Foundation
                </span>
                <span className="font-mono text-xs text-[#071426]/65">
                  Full-Stack · Data
                </span>
              </div>
              <p className="text-base leading-[1.72] text-[#071426] sm:text-lg font-medium">
                {DEVELOPER_PROFILE.originParagraphs[0]}
              </p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="border-2 border-[#071426] bg-[var(--theme-canvas)] p-6 sm:p-8 text-[#F5F5F5] comic-shadow-red halftone-dark"
            >
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#F5F5F5]/15 pb-3">
                <span className="font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[var(--theme-accent)]">
                  Panel 03 · Next Chapter
                </span>
                <span className="font-mono text-xs text-[#F5F5F5]/75">
                  Open to Roles
                </span>
              </div>
              <p className="text-base leading-[1.72] text-[#F5F5F5]/92 sm:text-lg">
                {DEVELOPER_PROFILE.originParagraphs[1]}
              </p>

              <div className="mt-6 grid gap-4 border-t border-[#F5F5F5]/15 pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--theme-accent)]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F5F5F5]/65">
                      Home Base
                    </p>
                    <p className="text-sm font-semibold text-[#F5F5F5]">
                      {DEVELOPER_PROFILE.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[var(--theme-secondary-bright)]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F5F5F5]/65">
                      Target Roles
                    </p>
                    <p className="text-sm font-semibold text-[#F5F5F5]">
                      {DEVELOPER_PROFILE.targetRoles.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
