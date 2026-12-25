import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DEVELOPER_PROFILE, NAV_LINKS } from '../data/portfolio';
import { SpiderEmblemSvg } from './WebGraphics';

export function Navbar({
  activeSection,
  onNavigate,
  onEmblemClick,
}: {
  activeSection: string;
  onNavigate: (event: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  onEmblemClick: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setMobileOpen(false);
    onNavigate(event, href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[var(--theme-canvas)]/95 backdrop-blur-md border-b border-[#F5F5F5]/15'
          : 'bg-[var(--theme-canvas)]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        {/* Zone 1: Interactive Spider Emblem + Single-line brand wordmark */}
        <div className="inline-flex min-w-0 items-center gap-2 shrink">
          <button
            type="button"
            onClick={onEmblemClick}
            aria-label="Spider emblem easter egg"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm transition-transform duration-150 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <SpiderEmblemSvg
              className="h-7 w-7"
              bodyColor="#F5F5F5"
              accentColor="var(--theme-accent)"
            />
          </button>
          <a
            href="#top"
            onClick={(event) => handleLinkClick(event, '#top')}
            className="truncate font-display text-xl font-black tracking-[0.05em] uppercase text-[#F5F5F5] hover:text-[var(--theme-accent)] transition-colors whitespace-nowrap sm:text-2xl sm:tracking-[0.06em]"
          >
            {DEVELOPER_PROFILE.projectName}
          </a>
        </div>

        {/* Zone 2: 5 concise single-line comic-chapter links with active section state */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => handleLinkClick(event, link.href)}
                className={`group relative py-1 font-display text-base font-bold tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F5F5F5]'
                    : 'text-[#F5F5F5]/80 hover:text-[#F5F5F5]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-[var(--theme-accent)] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(event) => handleLinkClick(event, '#contact')}
            className="inline-flex items-center justify-center bg-[var(--theme-accent)] px-5 py-2 font-display text-lg font-extrabold tracking-[0.08em] uppercase text-[#F5F5F5] border-2 border-[#071426] comic-shadow-ink hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center lg:hidden border border-[#F5F5F5]/25 bg-[var(--theme-surface)] text-[#F5F5F5] hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#F5F5F5]/15 bg-[var(--theme-canvas)] px-4 py-5 halftone-dark"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleLinkClick(event, link.href)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#F5F5F5]/10 px-2 font-display text-2xl font-extrabold tracking-[0.06em] uppercase text-[#F5F5F5] hover:text-[var(--theme-accent)]"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-sm font-mono text-[var(--theme-secondary-bright)]">
                  →
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={(event) => handleLinkClick(event, '#contact')}
              className="mt-4 inline-flex min-h-[46px] items-center justify-center bg-[var(--theme-accent)] px-5 py-2.5 font-display text-xl font-extrabold tracking-[0.08em] uppercase text-[#F5F5F5] border-2 border-[#071426] comic-shadow-blue"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
