import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSET_DIMENSIONS, DEVELOPER_PROFILE } from '../data/portfolio';
import { PORTFOLIO_ASSETS } from '../data/assets';
import { SpiderEmblemSvg } from './WebGraphics';

interface IntroLoaderProps {
  onComplete: () => void;
}

const TOTAL_MS = 5200;
const THWIP_AT_MS = 4050;
const EXIT_MS = 450;

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [showThwip, setShowThwip] = useState(false);
  const [exiting, setExiting] = useState(false);

  const exitingRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const lastPctRef = useRef(-1);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const triggerExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      onCompleteRef.current();
    }, EXIT_MS);
  }, []);

  useEffect(() => {
    exitingRef.current = false;
    let start: number | null = null;
    let rafId = 0;

    const step = (now: number) => {
      if (exitingRef.current) return;
      if (start === null) start = now;
      const elapsed = Math.max(0, now - start);
      const pct = Math.min(100, Math.round((elapsed / THWIP_AT_MS) * 100));
      if (pct !== lastPctRef.current) {
        lastPctRef.current = pct;
        setProgress(pct);
      }
      if (elapsed >= THWIP_AT_MS) {
        setShowThwip(true);
      }
      if (elapsed >= TOTAL_MS - EXIT_MS) {
        triggerExit();
        return;
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, [triggerExit]);

  return (
    <motion.div
      data-testid="intro-loader"
      role="dialog"
      aria-modal="true"
      aria-label="Opening intro animation"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.03 : 1 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#071426] px-4"
    >
      {/* 1. Dark City Skyline Gradually Illuminating */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.14, scale: 1.08 }}
        animate={{ opacity: 0.72, scale: 1 }}
        transition={{ duration: 3.9, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={PORTFOLIO_ASSETS.nycSkyline}
          width={ASSET_DIMENSIONS.nycSkyline.width}
          height={ASSET_DIMENSIONS.nycSkyline.height}
          fetchPriority="high"
          decoding="async"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071426]/85 via-[#071426]/60 to-[#071426]/95" />
        <div className="absolute inset-0 halftone-dark opacity-50" />
      </motion.div>

      {/* Skip Intro Button (always accessible immediately) */}
      <button
        type="button"
        onClick={triggerExit}
        className="absolute right-4 top-4 z-30 inline-flex min-h-[40px] items-center border-2 border-[#F5F5F5]/45 bg-[#071426]/85 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F5F5] hover:border-[#E62429] hover:bg-[#E62429] transition-colors cursor-pointer sm:right-6 sm:top-6"
      >
        Skip Intro →
      </button>

      {/* 4. Small Animated Spider Crawling Down a Web Strand */}
      <motion.div
        aria-hidden="true"
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 20, opacity: 1 }}
        transition={{ duration: 2.8, delay: 0.7, ease: 'easeInOut' }}
        className="absolute left-[14%] top-0 hidden flex-col items-center sm:flex"
      >
        <div className="h-44 w-[2px] bg-gradient-to-b from-[#F5F5F5]/30 to-[#F5F5F5]" />
        <div className="animate-spider-legs -mt-1">
          <SpiderEmblemSvg
            className="h-10 w-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]"
            bodyColor="#F5F5F5"
            accentColor="#E62429"
          />
        </div>
      </motion.div>

      {/* Central Web Construction & Large Spider Emblem */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          <svg
            viewBox="0 0 220 220"
            className="absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            {/* Radial web strands shooting out first */}
            {Array.from({ length: 12 }).map((_, idx) => {
              const angle = (Math.PI * 2 * idx) / 12 - Math.PI / 2;
              return (
                <motion.line
                  key={`ray-${idx}`}
                  x1="110"
                  y1="110"
                  x2={110 + Math.cos(angle) * 105}
                  y2={110 + Math.sin(angle) * 105}
                  stroke={idx % 3 === 0 ? '#E62429' : 'rgba(245,245,245,0.52)'}
                  strokeWidth="1.6"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.75, delay: 0.15 + idx * 0.04, ease: 'easeOut' }}
                />
              );
            })}

            {/* Concentric polygons knitting the web */}
            {[30, 54, 78, 100].map((radius, idx) => (
              <motion.polygon
                key={radius}
                points={Array.from({ length: 12 })
                  .map((_, side) => {
                    const angle = (Math.PI * 2 * side) / 12 - Math.PI / 2;
                    return `${(110 + Math.cos(angle) * radius).toFixed(1)},${(110 + Math.sin(angle) * radius).toFixed(1)}`;
                  })
                  .join(' ')}
                stroke={idx % 2 === 0 ? '#E62429' : '#1769AA'}
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0.25 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.65 + idx * 0.28, ease: 'easeOut' }}
              />
            ))}
          </svg>

          {/* Large Spider Emblem */}
          <motion.div
            initial={{ scale: 0.35, opacity: 0, rotate: -18 }}
            animate={{ scale: [0.35, 1.12, 1], opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <SpiderEmblemSvg
              className="h-24 w-24 sm:h-28 sm:w-28 drop-shadow-[0_0_24px_rgba(230,36,41,0.55)]"
              bodyColor="#F5F5F5"
              accentColor="#E62429"
            />
          </motion.div>
        </div>

        {/* Title & Requested Loading Copy */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.45 }}
          className="mt-4 font-display text-4xl font-black uppercase tracking-[0.08em] text-[#F5F5F5] sm:text-5xl drop-shadow-[3px_3px_0px_#071426]"
        >
          {DEVELOPER_PROFILE.projectName}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.75 }}
          className="mt-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#5aa9e6] sm:text-sm"
        >
          Preparing your friendly neighbourhood developer...
        </motion.p>

        {/* Web-Inspired Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 1.9 }}
          className="mt-6 w-full max-w-sm"
        >
          <div className="relative h-3 w-full overflow-hidden border-2 border-[#F5F5F5]/65 bg-[#071426]">
            <div
              className="h-full bg-gradient-to-r from-[#1769AA] via-[#E62429] to-[#F5F5F5] transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-xs tabular-nums text-[#F5F5F5]/80">
            <span>Weaving Experience</span>
            <span>{progress}%</span>
          </div>
        </motion.div>
      </div>

      {/* 8. Finale Comic-Style THWIP! Impact Burst */}
      <AnimatePresence>
        {showThwip && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.35, rotate: -14 }}
            animate={{ opacity: 1, scale: 1.15, rotate: -6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#071426]/45"
          >
            <svg
              viewBox="0 0 600 600"
              className="h-[140vmin] w-[140vmin] opacity-85"
              fill="none"
            >
              {Array.from({ length: 18 }).map((_, i) => {
                const angle = (Math.PI * 2 * i) / 18;
                return (
                  <line
                    key={i}
                    x1="300"
                    y1="300"
                    x2={300 + Math.cos(angle) * 290}
                    y2={300 + Math.sin(angle) * 290}
                    stroke={i % 2 === 0 ? '#F5F5F5' : '#E62429'}
                    strokeWidth={i % 3 === 0 ? 5 : 2.5}
                  />
                );
              })}
            </svg>
            <span className="comic-sfx absolute text-7xl text-[#F5F5F5] sm:text-9xl">
              THWIP!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
