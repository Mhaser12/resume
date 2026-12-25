import {
  ACHIEVEMENTS,
  DEVELOPER_PROFILE,
  EDUCATION_TIMELINE,
  MISSIONS,
  SKILL_CATEGORIES,
  type Mission,
  type SkillCategory,
  type SkillCategoryId,
} from '../data/portfolio';

export interface ContactDraftInput {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactDraftInput, string>>;
}

export function filterSkillCategories(
  categories: SkillCategory[],
  activeCategory: SkillCategoryId,
): SkillCategory[] {
  if (activeCategory === 'all') {
    return categories;
  }
  return categories.filter((category) => category.id === activeCategory);
}

export function findMissionById(
  missions: Mission[],
  missionId: string | null,
): Mission | null {
  if (!missionId) {
    return null;
  }
  return missions.find((mission) => mission.id === missionId) ?? null;
}

export function validateContactDraft(input: ContactDraftInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactDraftInput, string>> = {};
  const trimmedName = input.senderName.trim();
  const trimmedEmail = input.senderEmail.trim();
  const trimmedSubject = input.subject.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.senderName = 'Please enter your name.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.senderEmail = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please add a short subject line.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(input: ContactDraftInput): string {
  const subject = encodeURIComponent(input.subject.trim());
  const body = encodeURIComponent(
    `Hello Ansari,\n\n${input.message.trim()}\n\nFrom: ${input.senderName.trim()} (${input.senderEmail.trim()})`,
  );
  return `mailto:${DEVELOPER_PROFILE.email}?subject=${subject}&body=${body}`;
}

export function buildResumeSummaryText(): string {
  const skillsBlock = SKILL_CATEGORIES.map(
    (category) => `- ${category.label}: ${category.skills.join(', ')}`,
  ).join('\n');

  const missionsBlock = MISSIONS.map(
    (mission) =>
      `${mission.issueCode.toUpperCase()}: ${mission.title} (${mission.technologies.join(', ')})\n${mission.highlights
        .map((point) => `  * ${point}`)
        .join('\n')}`,
  ).join('\n\n');

  const educationBlock = EDUCATION_TIMELINE.map(
    (entry) => `- ${entry.degree} | ${entry.institution} (${entry.period})`,
  ).join('\n');

  const achievementsBlock = ACHIEVEMENTS.map(
    (entry) => `- [${entry.kind}] ${entry.title} — ${entry.issuer} (${entry.detail})`,
  ).join('\n');

  return [
    '============================================================',
    `${DEVELOPER_PROFILE.name.toUpperCase()}`,
    DEVELOPER_PROFILE.role,
    `Email: ${DEVELOPER_PROFILE.email} | Location: ${DEVELOPER_PROFILE.location}`,
    '============================================================',
    '',
    'NOTE: This is a downloadable plain-text resume summary placeholder.',
    'Replace with the official PDF resume file once uploaded.',
    '',
    'SUMMARY',
    ...DEVELOPER_PROFILE.originParagraphs,
    '',
    'TECHNICAL SKILLS',
    skillsBlock,
    '',
    'PROJECTS',
    missionsBlock,
    '',
    'EDUCATION',
    educationBlock,
    '',
    'CERTIFICATIONS & ACHIEVEMENTS',
    achievementsBlock,
    '',
    'LINKS',
    '- LinkedIn: [Placeholder — URL to be added]',
    '- GitHub: [Placeholder — URL to be added]',
  ].join('\n');
}

export function shouldSkipIntroLoader(
  search: string,
  prefersReducedMotion: boolean,
  forceSkip = false,
): boolean {
  if (prefersReducedMotion || forceSkip) {
    return true;
  }
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1' || params.get('nointro') === '1';
}

export function shouldTriggerSpiderSenseKey(
  key: string,
  targetTagName: string | null | undefined,
  isContentEditable = false,
): boolean {
  if (key.toLowerCase() !== 'p') {
    return false;
  }
  if (isContentEditable) {
    return false;
  }
  const tag = (targetTagName ?? '').toUpperCase();
  return !['INPUT', 'TEXTAREA', 'SELECT', 'OPTION'].includes(tag);
}

export function nextEmblemBurstState(
  timestamps: number[],
  now: number,
  windowMs = 2000,
  threshold = 3,
): { triggered: boolean; timestamps: number[] } {
  const recent = timestamps.filter((ts) => now - ts <= windowMs);
  recent.push(now);
  if (recent.length >= threshold) {
    return { triggered: true, timestamps: [] };
  }
  return { triggered: false, timestamps: recent };
}

