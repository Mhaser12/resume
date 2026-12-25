import { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText, Mail } from 'lucide-react';
import { ASSET_DIMENSIONS, DEVELOPER_PROFILE } from '../data/portfolio';
import { PORTFOLIO_ASSETS } from '../data/assets';
import { CornerWebSvg, SpiderEmblemSvg } from './WebGraphics';

interface HeroSectionProps {
  fxEnabled: boolean;
  onOpenResume: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onWebShot: (event: React.MouseEvent<HTMLElement>, sfx?: string) => void;
}

const COMIC_PARTICLES = [
  { left: '12%', bottom: '12%', dur: '8s', delay: '0s', size: 4, color: '#E62429' },
  { left: '24%', bottom: '6%', dur: '10s', delay: '1.4s', size: 3, color: '#F5F5F5' },
  { left: '38%', bottom: '16%', dur: '9s', delay: '0.6s', size: 4, color: '#5aa9e6' },
  { left: '52%', bottom: '10%', dur: '11s', delay: '2.1s', size: 3, color: '#E62429' },
  { left: '66%', bottom: '20%', dur: '7.5s', delay: '0.9s', size: 5, color: '#F5F5F5' },
  { left: '78%', bottom: '8%', dur: '9.5s', delay: '1.7s', size: 3, color: '#5aa9e6' },
  { left: '89%', bottom: '14%', dur: '8.5s', delay: '2.6s', size: 4, color: '#E62429' },
];

export function HeroSection({
  fxEnabled,
  onOpenResume,
  onWebShot,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [skyFailed, setSkyFailed] = useState(false);
  const [heroArtFailed, setHeroArtFailed] = useState(false);

  const rawPointerX = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 120, damping: 24, mass: 0.4 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const heroArtY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!fxEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
    rawPointerX.set(x);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => rawPointerX.set(0)}
      className="relative flex min-h-screen items-center overflow-hidden bg-[var(--theme-canvas)] pt-20 pb-16"
    >
      {/* Drifting New York-Inspired Night City Skyline Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-6 -bottom-16 overflow-hidden"
        aria-hidden="true"
      >
        {!skyFailed ? (
          <img
            src={PORTFOLIO_ASSETS.nycSkyline}
            width={ASSET_DIMENSIONS.nycSkyline.width}
            height={ASSET_DIMENSIONS.nycSkyline.height}
            fetchPriority="high"
            decoding="async"
            alt=""
            onError={() => setSkyFailed(true)}
            className="h-full w-full object-cover object-center animate-skyline-drift opacity-80"
          />
        ) : (
          <div className="h-full w-full bg-[var(--theme-canvas)] halftone-dark" />
        )}

        {/* Dramatic Red & Blue Comic Lighting Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/92 via-[#071426]/72 to-[#071426]/42" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_38%,rgba(230,36,41,0.28),transparent_48%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_68%,rgba(23,105,170,0.3),transparent_52%)]" />
        <div className="absolute inset-0 action-lines-radial opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-canvas)] via-transparent to-[#071426]/55" />
      </motion.div>

      {/* Edge Spiderweb Decorations */}
      <CornerWebSvg
        className="absolute left-0 top-14 h-56 w-56 opacity-75 sm:h-72 sm:w-72"
        strokeColor="rgba(245,245,245,0.28)"
      />
      <CornerWebSvg
        className="absolute right-0 top-14 h-52 w-52 scale-x-[-1] opacity-70 sm:h-64 sm:w-64"
        strokeColor="rgba(230,36,41,0.48)"
      />
      <CornerWebSvg
        className="absolute left-0 bottom-0 h-44 w-44 -rotate-90 opacity-45"
        strokeColor="rgba(23,105,170,0.5)"
      />

      {/* Floating Comic Particles */}
      {fxEnabled && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {COMIC_PARTICLES.map((particle, idx) => (
            <span
              key={idx}
              style={
                {
                  left: particle.left,
                  bottom: particle.bottom,
                  width: particle.size,
                  height: particle.size,
                  backgroundColor: particle.color,
                  '--dur': particle.dur,
                  '--delay': particle.delay,
                } as React.CSSProperties
              }
              className="animate-ember-float absolute rotate-45 opacity-0"
            />
          ))}
        </div>
      )}

      {/* Main Split-Screen Hero Composition */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Bold Comic Typography & Actions */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 inline-flex items-start gap-3 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F5F5]/95 sm:items-center"
            >
              <SpiderEmblemSvg
                className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0"
                bodyColor="#F5F5F5"
                accentColor="var(--theme-accent)"
              />
              <span>{DEVELOPER_PROFILE.tagline}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl font-display text-[clamp(3.15rem,7.2vw,6.1rem)] font-black leading-[0.9] tracking-[0.01em] uppercase text-[#F5F5F5] [text-wrap:balance] drop-shadow-[4px_4px_0px_#071426]"
            >
              Your Friendly{' '}
              <span className="text-[var(--theme-accent)]">Neighbourhood</span>{' '}
              Developer
            </motion.h1>

            {/* Name & Role Comic Caption Box */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 inline-block border-2 border-[#071426] bg-[#F5F5F5] px-5 py-3.5 text-[#071426] comic-shadow-red"
            >
              <p className="font-display text-2xl font-black tracking-[0.04em] uppercase sm:text-3xl leading-none">
                {DEVELOPER_PROFILE.name}
              </p>
              <p className="mt-1.5 font-mono text-xs font-semibold tracking-[0.08em] uppercase text-[var(--theme-secondary)] sm:text-sm">
                {DEVELOPER_PROFILE.role}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#F5F5F5]/92 sm:text-lg"
            >
              {DEVELOPER_PROFILE.supportingText}
            </motion.p>

            {/* Primary & Secondary Action Controls with Web-Shot FX */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <a
                href="#origin"
                onClick={(event) => onWebShot(event, 'THWIP!')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border-2 border-[#071426] bg-[var(--theme-accent)] px-6 py-3 font-display text-xl font-extrabold tracking-[0.08em] uppercase text-[#F5F5F5] comic-shadow-ink hover:-translate-y-0.5 hover:bg-[var(--theme-accent-hover)] transition-all whitespace-nowrap shrink-0 sm:w-auto"
              >
                <span>Explore My World</span>
                <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border-2 border-[#F5F5F5] bg-[#111318]/90 px-6 py-3 font-display text-xl font-extrabold tracking-[0.08em] uppercase text-[#F5F5F5] comic-shadow-blue hover:-translate-y-0.5 hover:bg-[var(--theme-secondary)] transition-all whitespace-nowrap shrink-0 cursor-pointer sm:w-auto"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View My Resume</span>
              </button>

              <a
                href="#contact"
                onClick={(event) => onWebShot(event, 'WHOOSH!')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border-2 border-[#F5F5F5]/40 bg-[#071426]/80 px-5 py-3 font-display text-xl font-extrabold tracking-[0.08em] uppercase text-[#F5F5F5] hover:-translate-y-0.5 hover:border-[#F5F5F5] transition-all whitespace-nowrap shrink-0 sm:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT: LARGE Animated Swinging Masked Red-and-Blue Spider-Hero Showcase */}
          <motion.div
            style={{
              y: heroArtY,
              x: pointerX,
            }}
            className="relative flex flex-col items-center lg:col-span-5"
          >
            {/* Swinging anchor attached straight up toward the top of the screen */}
            <div className="animate-web-swing relative w-full max-w-[390px] sm:max-w-[430px]">
              {/* Taut White Web Line extending to top of viewport on desktop, compact on mobile */}
              <div
                aria-hidden="true"
                className="mx-auto mb-0 hidden h-36 -mt-36 w-[3px] bg-gradient-to-b from-[#F5F5F5]/40 via-[#F5F5F5] to-[#F5F5F5] shadow-[0_0_12px_rgba(245,245,245,0.7)] lg:block"
              />
              <div
                aria-hidden="true"
                className="mx-auto mb-0 block h-6 w-[2px] bg-gradient-to-b from-transparent to-[#F5F5F5] lg:hidden"
              />

              {/* Comic Action Cover Frame holding BIG Red-and-Blue Masked Spider-Hero Artwork */}
              <div className="relative border-4 border-[#071426] bg-[#111318] comic-shadow-red overflow-hidden">
                {!heroArtFailed ? (
                  <img
                    src={PORTFOLIO_ASSETS.spiderClimbing}
                    width={ASSET_DIMENSIONS.spiderClimbing.width}
                    height={ASSET_DIMENSIONS.spiderClimbing.height}
                    fetchPriority="high"
                    decoding="async"
                    alt="Original comic-book illustration of a masked red-and-blue Spider-inspired superhero climbing a rain-slicked skyscraper over a glowing night metropolis"
                    onError={() => setHeroArtFailed(true)}
                    className="aspect-[3/4] max-h-[540px] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[3/4] max-h-[540px] w-full items-center justify-center bg-[#071426] p-8 text-center">
                    <SpiderEmblemSvg className="h-32 w-32" bodyColor="#F5F5F5" accentColor="#E62429" />
                  </div>
                )}

                {/* Subtle bottom dark rim for graphic readability */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071426]/90 via-[#071426]/30 to-transparent" />

                {/* Top comic issue corner stamp */}
                <div className="absolute left-3 top-3 border-2 border-[#071426] bg-[#E62429] px-2.5 py-1 text-xs font-display font-black tracking-[0.1em] uppercase text-[#F5F5F5]">
                  Issue #01
                </div>

                {/* Tilted THWIP! Comic Sound Effect */}
                <span
                  aria-hidden="true"
                  className="comic-sfx-blue pointer-events-none absolute bottom-4 right-4 -rotate-6 text-5xl text-[#F5F5F5] sm:text-6xl select-none"
                >
                  THWIP!
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
