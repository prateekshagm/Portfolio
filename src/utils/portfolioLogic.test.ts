import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILLS } from '../data/portfolioData';
import {
  buildMailtoUrl,
  filterProjects,
  filterSkills,
  getAdjacentProjectId,
  validateContactForm,
} from './portfolioLogic';

test('filterSkills returns all 10 requested skills when category is all', () => {
  const result = filterSkills(SKILLS, 'all');
  assert.equal(result.length, 10);
});

test('filterSkills filters strictly by category', () => {
  const aiMl = filterSkills(SKILLS, 'ai-ml');
  assert.deepEqual(
    aiMl.map((s) => s.name),
    ['Artificial Intelligence', 'Machine Learning', 'Prompt Engineering']
  );

  const web = filterSkills(SKILLS, 'languages-web');
  assert.deepEqual(
    web.map((s) => s.name),
    ['Python', 'HTML', 'CSS', 'JavaScript']
  );

  const platforms = filterSkills(SKILLS, 'platforms-tools');
  assert.deepEqual(
    platforms.map((s) => s.name),
    ['Firebase', 'Google AI Studio', 'Lovable']
  );
});

test('filterProjects returns all 4 projects or category subset', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 4);
  assert.equal(filterProjects(PROJECTS, 'ai-dl').length, 1);
  assert.equal(filterProjects(PROJECTS, 'web-apps').length, 2);
  assert.equal(filterProjects(PROJECTS, 'iot').length, 1);
});

test('validateContactForm rejects empty and malformed submissions', () => {
  const empty = validateContactForm({ name: ' ', email: '', message: '' });
  assert.equal(empty.isValid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const invalidEmail = validateContactForm({
    name: 'Asha',
    email: 'not-an-email',
    message: 'Interested in discussing an AI Engineer internship.',
  });
  assert.equal(invalidEmail.isValid, false);
  assert.equal(invalidEmail.errors.name, undefined);
  assert.ok(invalidEmail.errors.email);
  assert.equal(invalidEmail.errors.message, undefined);
});

test('validateContactForm accepts valid input', () => {
  const valid = validateContactForm({
    name: 'Asha Rao',
    email: 'asha.rao@company.com',
    message: 'We would love to invite you for an AI Engineer internship interview.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoUrl encodes subject and message safely', () => {
  const url = buildMailtoUrl('prateekshagm8@gmail.com', {
    name: 'Rohan & Team',
    email: 'rohan@acme.io',
    message: 'Hello Prateeksha — let us chat!',
  });
  assert.ok(url.startsWith('mailto:prateekshagm8@gmail.com?subject='));
  assert.ok(url.includes('Rohan%20%26%20Team'));
  assert.ok(url.includes('rohan%40acme.io'));
});

test('getAdjacentProjectId wraps cleanly in both directions', () => {
  const firstId = PROJECTS[0].id;
  const lastId = PROJECTS[PROJECTS.length - 1].id;
  assert.equal(getAdjacentProjectId(PROJECTS, firstId, 'prev'), lastId);
  assert.equal(getAdjacentProjectId(PROJECTS, lastId, 'next'), firstId);
  assert.equal(getAdjacentProjectId(PROJECTS, firstId, 'next'), PROJECTS[1].id);
});
