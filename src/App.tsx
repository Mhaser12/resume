import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_LINKS, type Mission } from './data/portfolio';
import {
  nextEmblemBurstState,
  shouldSkipIntroLoader,
  shouldTriggerSpiderSenseKey,
} from './utils/portfolioLogic';
import { playSpiderSenseSound, playWebThwipSound } from './utils/soundFx';
import { ErrorBoundary } from './components/ErrorBoundary';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OriginSection } from './components/OriginSection';
import { Footer } from './components/Footer';
import {
  ComicMarqueeDivider,
  WebSectionDivider,
} from './components/WebGraphics';
import {
  CrawlingSpider,
  EmblemBurstOverlay,
  SpiderSenseOverlay,
  SuitControls,
  WebCursorTrail,
  WebShotLayer,
  WebSwingTransition,
  type WebShotEvent,
} from './components/WebEffects';

// Code-split below-the-fold sections and modals for faster initial paint
const SuperpowersSection = lazy(() =>
  import('./components/SuperpowersSection').then((m) => ({ default: m.SuperpowersSection })),
);
const MissionsSection = lazy(() =>
  import('./components/MissionsSection').then((m) => ({ default: m.MissionsSection })),
);
const EducationSection = lazy(() =>
  import('./components/EducationSection').then((m) => ({ default: m.EducationSection })),
);
const AchievementsSection = lazy(() =>
  import('./components/AchievementsSection').then((m) => ({ default: m.AchievementsSection })),
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection })),
);
const MissionModal = lazy(() =>
  import('./components/PortfolioModals').then((m) => ({ default: m.MissionModal })),
);
const ResumeModal = lazy(() =>
  import('./components/PortfolioModals').then((m) => ({ default: m.ResumeModal })),
);
const PlaceholderLinkModal = lazy(() =>
  import('./components/PortfolioModals').then((m) => ({ default: m.PlaceholderLinkModal })),
);

function SectionFallback({ dark = true }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`min-h-[320px] w-full ${dark ? 'bg-[var(--theme-canvas)]' : 'bg-[#F5F5F5]'}`}
    />
  );
}

export default function App() {
  // Show cinematic intro on initial visit & browser reload (unless reduced-motion or ?autostart=1/?nointro=1)
  const [showLoader, setShowLoader] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !shouldSkipIntroLoader(window.location.search, reduced);
  });

  const [suitMode, setSuitMode] = useState<'classic' | 'stealth'>('classic');
  const [spiderSense, setSpiderSense] = useState(false);
  const [sensePulse, setSensePulse] = useState(false);
  const [senseNotice, setSenseNotice] = useState<string | null>(null);
  const [fxEnabled, setFxEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [shots, setShots] = useState<WebShotEvent[]>([]);
  const [swingKey, setSwingKey] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('#origin');

  const shotCounter = useRef(0);
  const emblemClicksRef = useRef<number[]>([]);
  const noticeTimerRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const shotTimersRef = useRef<Set<number>>(new Set());

  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [placeholderPlatform, setPlaceholderPlatform] = useState<
    'LinkedIn' | 'GitHub' | null
  >(null);

  const senseActive = spiderSense || sensePulse;

  const showToast = useCallback((message: string, durationMs = 2400) => {
    setSenseNotice(message);
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setSenseNotice(null);
    }, durationMs);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.suit = suitMode;
  }, [suitMode]);

  useEffect(() => {
    document.documentElement.dataset.fx = fxEnabled ? 'on' : 'off';
  }, [fxEnabled]);

  useEffect(() => {
    document.documentElement.dataset.spidersense = senseActive ? 'on' : 'off';
  }, [senseActive]);

  // Clean up all timers on unmount
  useEffect(() => {
    const timers = shotTimersRef.current;
    return () => {
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  // Track active section in Navbar using IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const ids = ['#top', ...NAV_LINKS.map((l) => l.href), '#contact'];
    const elements = ids
      .map((selector) => document.querySelector(selector))
      .filter((el): el is Element => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Easter Egg #2: Pressing "P" triggers a brief Spider-Sense pulse outside form inputs
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (!shouldTriggerSpiderSenseKey(event.key, target?.tagName, target?.isContentEditable)) {
        return;
      }
      setSensePulse(true);
      playSpiderSenseSound(soundEnabled);
      showToast('SPIDER-SENSE TINGLING!', 2400);
      if (pulseTimerRef.current) {
        window.clearTimeout(pulseTimerRef.current);
      }
      pulseTimerRef.current = window.setTimeout(() => {
        setSensePulse(false);
      }, 2400);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [soundEnabled, showToast]);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowLoader(true);
  }, []);

  const fireWebShot = useCallback(
    (event: React.MouseEvent<HTMLElement>, sfx = 'THWIP!') => {
      playWebThwipSound(soundEnabled);
      if (!fxEnabled) return;
      const id = ++shotCounter.current;
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;
      setShots((prev) => [...prev.slice(-3), { id, x, y, sfx }]);
      const timerId = window.setTimeout(() => {
        shotTimersRef.current.delete(timerId);
        setShots((prev) => prev.filter((item) => item.id !== id));
      }, 680);
      shotTimersRef.current.add(timerId);
    },
    [fxEnabled, soundEnabled],
  );

  // Easter Egg #1: Clicking the Spider Emblem 3 times rapidly triggers a burst
  const handleEmblemClick = useCallback(() => {
    const next = nextEmblemBurstState(emblemClicksRef.current, Date.now());
    emblemClicksRef.current = next.timestamps;
    if (next.triggered) {
      playWebThwipSound(soundEnabled);
      setBurstKey((prev) => prev + 1);
      showToast('SECRET WEB BURST UNLOCKED!', 2200);
    }
  }, [soundEnabled, showToast]);

  const handleToggleSpiderSense = useCallback(() => {
    setSpiderSense((prev) => {
      const next = !prev;
      if (next) {
        playSpiderSenseSound(soundEnabled);
        showToast('SPIDER-SENSE ACTIVATED', 2600);
      } else {
        showToast('SPIDER-SENSE OFF', 1400);
      }
      return next;
    });
  }, [soundEnabled, showToast]);

  const handleComicNavigate = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      setActiveSection(href);
      fireWebShot(event, 'WHOOSH!');
      if (fxEnabled) {
        setSwingKey((prev) => prev + 1);
      }
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, fxEnabled ? 120 : 0);
    },
    [fireWebShot, fxEnabled],
  );

  const handleOpenResume = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      fireWebShot(event, 'THWIP!');
      setResumeOpen(true);
    },
    [fireWebShot],
  );

  const handleSelectMission = useCallback(
    (mission: Mission, event: React.MouseEvent<HTMLButtonElement>) => {
      fireWebShot(event, mission.sfx);
      setSelectedMission(mission);
    },
    [fireWebShot],
  );

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[var(--theme-canvas)] text-[#F5F5F5]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:border-2 focus:border-[#071426] focus:bg-[#E62429] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:text-[#F5F5F5]"
          >
            Skip to main content
          </a>

          {showLoader && <IntroLoader onComplete={handleLoaderComplete} />}

          <SpiderSenseOverlay active={senseActive} notification={senseNotice} />
          <EmblemBurstOverlay burstKey={burstKey} />
          <WebCursorTrail enabled={fxEnabled} />
          <CrawlingSpider enabled={fxEnabled} />
          <WebShotLayer shots={shots} />
          <WebSwingTransition activeKey={swingKey} />

          <Navbar
            activeSection={activeSection}
            onNavigate={handleComicNavigate}
            onEmblemClick={handleEmblemClick}
          />

          <main id="main-content">
            <HeroSection
              fxEnabled={fxEnabled}
              onOpenResume={handleOpenResume}
              onWebShot={fireWebShot}
            />

            <ComicMarqueeDivider
              variant="red"
              items={[
                'Full-Stack Web Developer',
                'Data Analyst',
                'React.js & Node.js',
                'Python & Power BI',
                'Mumbai, India',
              ]}
            />

            <WebSectionDivider
              topColor="var(--theme-canvas)"
              bottomColor="#F5F5F5"
              accentColor="var(--theme-accent)"
            />

            <OriginSection />

            <WebSectionDivider
              topColor="#F5F5F5"
              bottomColor="var(--theme-canvas)"
              accentColor="var(--theme-secondary)"
            />

            <Suspense fallback={<SectionFallback dark />}>
              <SuperpowersSection onWebShot={fireWebShot} />
            </Suspense>

            <ComicMarqueeDivider
              variant="blue"
              items={[
                'Mission Briefings',
                'Online Web Meeting App',
                'Office Management System',
                'REST APIs & Databases',
              ]}
            />

            <Suspense fallback={<SectionFallback dark />}>
              <MissionsSection onSelectMission={handleSelectMission} />
            </Suspense>

            <WebSectionDivider
              topColor="var(--theme-surface)"
              bottomColor="#F5F5F5"
              accentColor="var(--theme-accent)"
            />

            <Suspense fallback={<SectionFallback dark={false} />}>
              <EducationSection />
            </Suspense>

            <WebSectionDivider
              topColor="#F5F5F5"
              bottomColor="var(--theme-canvas)"
              accentColor="var(--theme-secondary)"
            />

            <Suspense fallback={<SectionFallback dark />}>
              <AchievementsSection />
            </Suspense>

            <Suspense fallback={<SectionFallback dark />}>
              <ContactSection
                onOpenResume={handleOpenResume}
                onShowPlaceholderNotice={(platform) => setPlaceholderPlatform(platform)}
                onWebShot={fireWebShot}
              />
            </Suspense>
          </main>

          <Footer onReplayIntro={handleReplayIntro} />

          <SuitControls
            suitMode={suitMode}
            spiderSense={spiderSense}
            fxEnabled={fxEnabled}
            soundEnabled={soundEnabled}
            onToggleSuit={() =>
              setSuitMode((prev) => (prev === 'classic' ? 'stealth' : 'classic'))
            }
            onToggleSpiderSense={handleToggleSpiderSense}
            onToggleFx={() => setFxEnabled((prev) => !prev)}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />

          <Suspense fallback={null}>
            {selectedMission && (
              <MissionModal
                mission={selectedMission}
                onClose={() => setSelectedMission(null)}
              />
            )}
            {resumeOpen && (
              <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
            )}
            {placeholderPlatform && (
              <PlaceholderLinkModal
                platform={placeholderPlatform}
                onClose={() => setPlaceholderPlatform(null)}
              />
            )}
          </Suspense>
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
