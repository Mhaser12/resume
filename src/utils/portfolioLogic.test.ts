import test from 'node:test';
import assert from 'node:assert/strict';
import { MISSIONS, SKILL_CATEGORIES } from '../data/portfolio';
import {
  buildMailtoHref,
  buildResumeSummaryText,
  filterSkillCategories,
  findMissionById,
  nextEmblemBurstState,
  shouldSkipIntroLoader,
  shouldTriggerSpiderSenseKey,
  validateContactDraft,
} from './portfolioLogic';

test('filterSkillCategories returns all categories when "all" is selected', () => {
  const result = filterSkillCategories(SKILL_CATEGORIES, 'all');
  assert.equal(result.length, 6);
});

test('filterSkillCategories isolates the selected category without losing skills', () => {
  const result = filterSkillCategories(SKILL_CATEGORIES, 'data-analytics');
  assert.equal(result.length, 1);
  assert.deepEqual(result[0].skills, ['Pandas', 'NumPy', 'Power BI', 'Advanced Excel']);
});

test('findMissionById returns matching mission or null', () => {
  const mission = findMissionById(MISSIONS, 'online-web-meeting');
  assert.equal(mission?.title, 'Online Web Meeting Application');
  assert.equal(findMissionById(MISSIONS, 'non-existent'), null);
  assert.equal(findMissionById(MISSIONS, null), null);
});

test('validateContactDraft catches empty and invalid inputs', () => {
  const invalid = validateContactDraft({
    senderName: 'A',
    senderEmail: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.senderName);
  assert.ok(invalid.errors.senderEmail);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactDraft({
    senderName: 'Recruiter Team',
    senderEmail: 'team@company.com',
    subject: 'Web Developer Role',
    message: 'We would love to connect regarding an entry-level developer opportunity.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref targets verified developer email with encoded subject and body', () => {
  const href = buildMailtoHref({
    senderName: 'Jordan',
    senderEmail: 'jordan@example.com',
    subject: 'Portfolio Inquiry',
    message: 'Hello, reaching out about a Data Analyst opening.',
  });
  assert.ok(href.startsWith('mailto:mhaseransari@gmail.com?subject=Portfolio%20Inquiry&body='));
  assert.ok(href.includes('jordan%40example.com'));
});

test('buildResumeSummaryText includes verified details and placeholder disclaimer', () => {
  const text = buildResumeSummaryText();
  assert.ok(text.includes('ANSARI MOHAMMED MHASER'));
  assert.ok(text.includes('placeholder'));
  assert.ok(text.includes('Online Web Meeting Application'));
  assert.ok(text.includes('Office Management System'));
  assert.ok(text.includes('Mumbai University'));
  assert.ok(text.includes('Burhani College, Mumbai'));
  assert.ok(text.includes('Dr. Angela Yu'));
  assert.ok(text.includes('Bronze Medalist'));
});

test('shouldSkipIntroLoader respects autostart/nointro flags, reduced motion, and forceSkip', () => {
  assert.equal(shouldSkipIntroLoader('?autostart=1', false, false), true);
  assert.equal(shouldSkipIntroLoader('?nointro=1', false, false), true);
  assert.equal(shouldSkipIntroLoader('', true, false), true);
  assert.equal(shouldSkipIntroLoader('', false, true), true);
  assert.equal(shouldSkipIntroLoader('', false, false), false);
});

test('shouldTriggerSpiderSenseKey ignores form fields and non-P keys', () => {
  assert.equal(shouldTriggerSpiderSenseKey('p', 'BODY', false), true);
  assert.equal(shouldTriggerSpiderSenseKey('P', 'DIV', false), true);
  assert.equal(shouldTriggerSpiderSenseKey('p', 'INPUT', false), false);
  assert.equal(shouldTriggerSpiderSenseKey('P', 'TEXTAREA', false), false);
  assert.equal(shouldTriggerSpiderSenseKey('p', 'DIV', true), false);
  assert.equal(shouldTriggerSpiderSenseKey('k', 'BODY', false), false);
});

test('nextEmblemBurstState triggers after 3 rapid clicks and resets', () => {
  const s1 = nextEmblemBurstState([], 1000);
  assert.equal(s1.triggered, false);
  const s2 = nextEmblemBurstState(s1.timestamps, 1400);
  assert.equal(s2.triggered, false);
  const s3 = nextEmblemBurstState(s2.timestamps, 1900);
  assert.equal(s3.triggered, true);
  assert.equal(s3.timestamps.length, 0);

  const stale = nextEmblemBurstState([1000, 1100], 5000);
  assert.equal(stale.triggered, false);
  assert.equal(stale.timestamps.length, 1);
});
