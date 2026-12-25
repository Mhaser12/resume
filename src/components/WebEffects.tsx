import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Shield, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { SpiderEmblemSvg } from './WebGraphics';

export interface WebShotEvent {
  id: number;
  x: number;
  y: number;
  sfx: string;
}

/**
 * Lightweight desktop-only canvas spiderweb cursor trail + particle burst on click.
 */
export function WebCursorTrail({ enabled }: { enabled: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    type Point = { x: number; y: number; life: number };
    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
      radius: number;
    };

    const trail: Point[] = [];
    const particles: Particle[] = [];
    let rafId = 0;
    let running = false;
    let lastSpawn = 0;

    const ensureRunning = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event: MouseEvent) => {
      trail.push({ x: event.clientX, y: event.clientY, life: 1 });
      if (trail.length > 22) trail.shift();

      const now = performance.now();
      if (now - lastSpawn > 90 && particles.length < 35) {
        lastSpawn = now;
        particles.push({
          x: event.clientX,
          y: event.clientY,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4 - 0.3,
          life: 1,
          color: Math.random() > 0.45 ? '#F5F5F5' : '#E62429',
          radius: 1.2 + Math.random() * 1.4,
        });
      }
      ensureRunning();
    };

    const onClick = (event: MouseEvent) => {
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.25;
        const speed = 1.6 + Math.random() * 2.4;
        particles.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: i % 2 === 0 ? '#F5F5F5' : '#E62429',
          radius: 1.8,
        });
      }
      ensureRunning();
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 1; i < trail.length; i++) {
        const prev = trail[i - 1];
        const curr = trail[i];
        curr.life *= 0.92;
        if (curr.life > 0.04) {
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(245, 245, 245, ${curr.life * 0.42})`;
          ctx.lineWidth = Math.max(0.6, curr.life * 1.8);
          ctx.stroke();

          if (i > 2 && i % 3 === 0) {
            ctx.beginPath();
            ctx.moveTo(curr.x, curr.y);
            ctx.lineTo(trail[i - 3].x + 5, trail[i - 3].y - 5);
            ctx.strokeStyle = `rgba(230, 36, 41, ${curr.life * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      while (trail.length > 0 && trail[0].life < 0.04) {
        trail.shift();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.032;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life * 0.8);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (trail.length > 1 || particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onClick, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onClick);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] hidden md:block"
    />
  );
}

/**
 * Interactive crawling SVG spider on a silk strand.
 * Clicking stops the crawl and opens a comic speech bubble.
 */
export function CrawlingSpider({ enabled }: { enabled: boolean }) {
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setBubbleOpen(false);
    };
    const onVisibility = () => {
      setPageHidden(document.hidden);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  if (!enabled && !bubbleOpen) return null;

  return (
    <div
      data-testid="crawling-spider"
      className="fixed right-3 top-16 z-30 hidden sm:flex flex-col items-end lg:right-5"
    >
      {/* Vertical Silk Thread */}
      <div className="relative flex flex-col items-center mr-4">
        <div className="h-56 w-[1.5px] bg-gradient-to-b from-[#F5F5F5]/75 via-[#F5F5F5]/35 to-transparent" />

        <div
          className="animate-spider-crawl absolute top-0 left-1/2 -translate-x-1/2"
          style={{ animationPlayState: bubbleOpen || pageHidden ? 'paused' : 'running' }}
        >
          {/* Speech Bubble positioned absolutely to the left so the spider never shifts */}
          <AnimatePresence>
            {bubbleOpen && (
              <motion.div
                role="status"
                initial={{ opacity: 0, x: 10, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.92 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto absolute right-full top-1 mr-2 w-52 border-2 border-[#071426] bg-[#F5F5F5] px-3.5 py-2.5 text-left text-[#071426] comic-shadow-red"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#E62429]">
                  Spider Says
                </p>
                <p className="mt-0.5 text-xs font-bold leading-snug text-[#071426]">
                  A developer&apos;s work is never done!
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setBubbleOpen((prev) => !prev)}
            aria-expanded={bubbleOpen}
            aria-label={bubbleOpen ? 'Close spider message and resume crawling' : 'Click the crawling spider for a message'}
            className="animate-spider-legs flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#E62429] cursor-pointer"
          >
            <SpiderEmblemSvg
              className="h-10 w-10 drop-shadow-[0_3px_8px_rgba(0,0,0,0.95)] transition-transform hover:scale-110"
              bodyColor="#F5F5F5"
              accentColor="#E62429"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Animated radial web-shooting burst + shooting web strand + comic SFX pop.
 */
export function WebShotLayer({ shots }: { shots: WebShotEvent[] }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      <AnimatePresence>
        {shots.map((shot) => (
          <motion.div
            key={shot.id}
            initial={{ opacity: 0.98, scale: 0.2 }}
            animate={{ opacity: 0, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
            style={{
              left: shot.x - 100,
              top: shot.y - 100,
            }}
            className="absolute flex h-[200px] w-[200px] items-center justify-center"
          >
            <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
              {/* Long diagonal web strand shooting outward */}
              <line
                x1="100"
                y1="100"
                x2="195"
                y2="10"
                stroke="#F5F5F5"
                strokeWidth="3"
              />
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (Math.PI * 2 * i) / 12;
                return (
                  <line
                    key={i}
                    x1="100"
                    y1="100"
                    x2={100 + Math.cos(angle) * 92}
                    y2={100 + Math.sin(angle) * 92}
                    stroke={i % 2 === 0 ? '#F5F5F5' : '#E62429'}
                    strokeWidth="2.1"
                  />
                );
              })}
              <circle cx="100" cy="100" r="24" stroke="#F5F5F5" strokeWidth="1.8" />
              <circle cx="100" cy="100" r="56" stroke="#1769AA" strokeWidth="1.6" strokeDasharray="8 6" />
            </svg>
            <span className="comic-sfx absolute -top-2 text-3xl text-[#F5F5F5] -rotate-12 whitespace-nowrap">
              {shot.sfx}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * Diagonal web-swing transition with swinging superhero silhouette SVG & web strand.
 */
export function WebSwingTransition({ activeKey }: { activeKey: number }) {
  return (
    <AnimatePresence>
      {activeKey > 0 && (
        <motion.div
          key={activeKey}
          aria-hidden="true"
          initial={{ x: '-115%', opacity: 0.94 }}
          animate={{ x: '115%', opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-y-0 left-0 z-[55] flex w-[68vw] -skew-x-12 items-center justify-center border-x-4 border-[#F5F5F5] bg-gradient-to-r from-[#071426]/92 via-[#E62429]/82 to-[#1769AA]/80"
        >
          {/* Shooting diagonal web strand */}
          <div className="absolute inset-x-0 top-1/3 h-[3px] -rotate-6 bg-[#F5F5F5] shadow-[0_0_16px_#F5F5F5]" />
          <div className="relative flex flex-col items-center">
            {/* Original swinging silhouette emblem */}
            <SpiderEmblemSvg
              className="h-24 w-24 sm:h-32 sm:w-32 drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
              bodyColor="#F5F5F5"
              accentColor="#071426"
            />
            <span className="comic-sfx mt-2 text-5xl text-[#F5F5F5] sm:text-7xl tracking-widest">
              WHOOSH!
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Spider-Sense atmospheric red/blue screen pulse overlay & notification banner.
 */
export function SpiderSenseOverlay({
  active,
  notification,
}: {
  active: boolean;
  notification: string | null;
}) {
  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            data-testid="spidersense-overlay"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none fixed inset-0 z-[45] overflow-hidden"
          >
            {/* Red & Electric Blue pulsing edge glow */}
            <div className="animate-spidersense-pulse absolute inset-0 shadow-[inset_0_0_95px_rgba(230,36,41,0.52),inset_0_0_160px_rgba(23,105,170,0.42)]" />
            {/* Subtle corner spider-sense radial waves */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(230,36,41,0.22),transparent_32%),radial-gradient(circle_at_100%_100%,rgba(23,105,170,0.24),transparent_34%)]" />
            {/* Subtle floating web particles */}
            {[
              { left: '15%', top: '28%' },
              { left: '84%', top: '22%' },
              { left: '12%', top: '72%' },
              { left: '88%', top: '68%' },
            ].map((pos, idx) => (
              <span
                key={idx}
                style={{
                  left: pos.left,
                  top: pos.top,
                  '--dur': `${3.8 + idx * 0.6}s`,
                  '--delay': `${idx * 0.3}s`,
                } as React.CSSProperties}
                className="animate-ember-float absolute h-2 w-2 rotate-45 bg-[#F5F5F5]"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed left-1/2 top-20 z-[80] -translate-x-1/2 border-2 border-[#071426] bg-[#E62429] px-5 py-2 font-display text-xl font-black uppercase tracking-[0.1em] text-[#F5F5F5] comic-shadow-ink whitespace-nowrap"
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Full-viewport center web burst triggered by clicking the navbar spider emblem 3 times.
 */
export function EmblemBurstOverlay({ burstKey }: { burstKey: number }) {
  return (
    <AnimatePresence>
      {burstKey > 0 && (
        <motion.div
          key={burstKey}
          aria-hidden="true"
          initial={{ opacity: 0.95, scale: 0.25 }}
          animate={{ opacity: 0, scale: 1.75 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-[75] flex items-center justify-center"
        >
          <svg viewBox="0 0 360 360" className="h-[75vmin] w-[75vmin]" fill="none">
            {Array.from({ length: 16 }).map((_, idx) => {
              const angle = (Math.PI * 2 * idx) / 16;
              return (
                <line
                  key={idx}
                  x1="180"
                  y1="180"
                  x2={180 + Math.cos(angle) * 172}
                  y2={180 + Math.sin(angle) * 172}
                  stroke={idx % 2 === 0 ? '#F5F5F5' : '#E62429'}
                  strokeWidth="2.8"
                />
              );
            })}
            <circle cx="180" cy="180" r="46" stroke="#F5F5F5" strokeWidth="2.5" />
            <circle cx="180" cy="180" r="96" stroke="#1769AA" strokeWidth="2.4" strokeDasharray="10 8" />
          </svg>
          <span className="comic-sfx absolute text-5xl text-[#F5F5F5] sm:text-7xl -rotate-6">
            THWIP-BOOM!
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Compact working bottom-left control dock: Suit Mode, Spider-Sense, Web FX, and Sound.
 */
export function SuitControls({
  suitMode,
  spiderSense,
  fxEnabled,
  soundEnabled,
  onToggleSuit,
  onToggleSpiderSense,
  onToggleFx,
  onToggleSound,
}: {
  suitMode: 'classic' | 'stealth';
  spiderSense: boolean;
  fxEnabled: boolean;
  soundEnabled: boolean;
  onToggleSuit: () => void;
  onToggleSpiderSense: () => void;
  onToggleFx: () => void;
  onToggleSound: () => void;
}) {
  return (
    <div
      role="region"
      aria-label="Visual and audio controls"
      className="fixed bottom-3 left-3 z-40 flex max-w-[calc(100vw-24px)] flex-wrap items-center gap-1 border-2 border-[#071426] bg-[#111318]/95 p-1 backdrop-blur-md comic-shadow-ink"
    >
      <button
        type="button"
        onClick={onToggleSpiderSense}
        aria-pressed={spiderSense}
        className={`inline-flex min-h-[34px] items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
          spiderSense
            ? 'bg-[#E62429] text-[#F5F5F5]'
            : 'text-[#F5F5F5] hover:bg-[#F5F5F5]/12'
        }`}
      >
        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Spider-Sense</span>
      </button>

      <span className="h-4 w-px bg-[#F5F5F5]/20" aria-hidden="true" />

      <button
        type="button"
        onClick={onToggleSuit}
        aria-pressed={suitMode === 'stealth'}
        className="inline-flex min-h-[34px] items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F5F5F5] hover:bg-[#F5F5F5]/12 transition-colors cursor-pointer whitespace-nowrap"
      >
        <Shield className="h-3.5 w-3.5 text-[var(--theme-accent)]" aria-hidden="true" />
        <span>{suitMode === 'classic' ? 'Classic' : 'Stealth'}</span>
      </button>

      <span className="hidden h-4 w-px bg-[#F5F5F5]/20 sm:inline-block" aria-hidden="true" />

      <button
        type="button"
        onClick={onToggleFx}
        aria-pressed={fxEnabled}
        className="hidden sm:inline-flex min-h-[34px] items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F5F5F5] hover:bg-[#F5F5F5]/12 transition-colors cursor-pointer whitespace-nowrap"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#5aa9e6]" aria-hidden="true" />
        <span>{fxEnabled ? 'FX On' : 'FX Off'}</span>
      </button>

      <span className="h-4 w-px bg-[#F5F5F5]/20" aria-hidden="true" />

      <button
        type="button"
        onClick={onToggleSound}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
        className={`inline-flex min-h-[34px] items-center gap-1.5 px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
          soundEnabled
            ? 'bg-[#1769AA] text-[#F5F5F5]'
            : 'text-[#F5F5F5]/80 hover:bg-[#F5F5F5]/12 hover:text-[#F5F5F5]'
        }`}
      >
        {soundEnabled ? (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
      </button>
    </div>
  );
}
