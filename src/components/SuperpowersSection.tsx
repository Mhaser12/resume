import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SKILL_CATEGORIES,
  type SkillCategoryId,
} from '../data/portfolio';
import { filterSkillCategories } from '../utils/portfolioLogic';
import { HeadingWebBackdrop, PowerEmblem, CornerWebSvg } from './WebGraphics';

const FILTER_OPTIONS: Array<{ id: SkillCategoryId; label: string }> = [
  { id: 'all', label: 'All Powers' },
  ...SKILL_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
  })),
];

export function SuperpowersSection({
  onWebShot,
}: {
  onWebShot: (event: React.MouseEvent<HTMLElement>, sfx?: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const visibleCategories = filterSkillCategories(SKILL_CATEGORIES, activeCategory);

  const selectedLabel =
    FILTER_OPTIONS.find((option) => option.id === activeCategory)?.label ?? 'All Powers';

  return (
    <section
      id="superpowers"
      className="relative scroll-mt-16 bg-[var(--theme-canvas)] py-20 text-[#F5F5F5] sm:py-28 halftone-dark overflow-hidden"
    >
      <CornerWebSvg
        className="absolute left-0 top-0 h-52 w-52 opacity-40"
        strokeColor="rgba(230,36,41,0.35)"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Spiderweb Backdrop */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b-2 border-[#F5F5F5]/15 pb-6"
        >
          <HeadingWebBackdrop
            className="absolute -left-8 -top-10 h-36 w-52 opacity-75"
            strokeColor="rgba(23,105,170,0.42)"
          />
          <div className="relative z-10">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-accent)]">
              Chapter 02 · Technical Skills
            </p>
            <h2 className="mt-1 font-display text-5xl font-black uppercase leading-[0.94] tracking-[0.01em] text-[#F5F5F5] sm:text-6xl">
              Superpowers
            </h2>
          </div>
          <p className="relative z-10 max-w-md text-sm text-[#F5F5F5]/78 md:text-right">
            Select a category to filter the skill panels—strictly listing tools and technologies from my real stack.
          </p>
        </motion.div>

        {/* Interactive Power Selection Bar */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-2.5"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = option.id === activeCategory;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={(event) => {
                  setActiveCategory(option.id);
                  onWebShot(event, 'THWIP!');
                }}
                className={`min-h-[42px] px-4 py-2 font-display text-lg font-extrabold tracking-[0.06em] uppercase border-2 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#071426] bg-[var(--theme-accent)] text-[#F5F5F5] comic-shadow-blue -translate-y-0.5'
                    : 'border-[#F5F5F5]/20 bg-[var(--theme-surface)] text-[#F5F5F5]/85 hover:border-[var(--theme-secondary)] hover:text-[#F5F5F5]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Comic Power Panels Grid */}
        <div
          aria-live="polite"
          aria-label={`Showing ${selectedLabel}`}
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const isRed = category.accent === 'red';
              return (
                <motion.article
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative flex flex-col justify-between border-2 border-[#071426] bg-[var(--theme-surface)] p-6 transition-transform duration-200 hover:-translate-y-1.5 ${
                    isRed ? 'comic-shadow-red' : 'comic-shadow-blue'
                  }`}
                >
                  <div>
                    <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#F5F5F5]/12 pb-4">
                      <div>
                        <p
                          className={`font-mono text-xs font-semibold tracking-[0.12em] uppercase ${
                            isRed ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-secondary-bright)]'
                          }`}
                        >
                          Power {category.issueNumber} · {category.powerTitle}
                        </p>
                        <h3 className="mt-1 font-display text-3xl font-black uppercase tracking-[0.02em] text-[#F5F5F5]">
                          {category.label}
                        </h3>
                      </div>

                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#071426] text-[#F5F5F5] transition-transform duration-200 group-hover:rotate-6 ${
                          isRed ? 'bg-[var(--theme-accent)]' : 'bg-[var(--theme-secondary)]'
                        }`}
                      >
                        <PowerEmblem categoryId={category.id} className="h-6 w-6" />
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#F5F5F5]/75">
                      {category.summary}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-y-2.5 border-t border-[#F5F5F5]/12 pt-5">
                      {category.skills.map((skill, index) => (
                        <li
                          key={skill}
                          className="flex items-center gap-3 text-base font-semibold text-[#F5F5F5]"
                        >
                          <span
                            className={`font-mono text-xs ${
                              isRed ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-secondary-bright)]'
                            }`}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={(event) => {
                      setActiveCategory(
                        activeCategory === category.id ? 'all' : category.id,
                      );
                      onWebShot(event, 'SNAP!');
                    }}
                    className={`mt-6 inline-flex min-h-[36px] items-center self-start font-mono text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer underline-offset-4 hover:underline ${
                      isRed
                        ? 'text-[var(--theme-accent)] hover:text-[#F5F5F5]'
                        : 'text-[var(--theme-secondary-bright)] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {activeCategory === category.id
                      ? 'Show all powers →'
                      : `Focus on ${category.label} →`}
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
