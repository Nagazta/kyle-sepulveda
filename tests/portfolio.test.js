import { studies } from "../src/data/studies.js";
import { artifacts, checks } from "../src/data/lab.js";
import { profile } from "../src/data/profile.js";
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from "node:fs";
import { projects } from "../src/data/projects.js";
import { getBotResponse } from '../src/components/chatbot/chatbotData.js';

test('chat recognizes multi-word questions, not substring collisions', () => {
  assert.match(getBotResponse('Which skills does Kyle have?'), /Python/);
  assert.match(getBotResponse('Can I hire Kyle?'), /kyle.sepulveda27@gmail.com/);
  assert.match(getBotResponse('What about his work experience?'), /QA Intern at Oltek/);
  assert.match(getBotResponse('What about RoadWatch?'), /Spring Boot/);
  assert.match(getBotResponse('Where is his CV?'), /résumé/);
  assert.match(getBotResponse('shipping'), /don't have confirmed/);
  assert.match(getBotResponse('Hello'), /Hello/);
});
test('chat distinguishes QA internship from personal development projects', () => {
  assert.match(getBotResponse('Where does Kyle work?'), /QA Intern at Oltek/);
  assert.match(getBotResponse('Tell me about the internship'), /June 15, 2026/);
  assert.match(getBotResponse('QA skills'), /Playwright/);
  assert.match(getBotResponse('Is Kyle a developer?'), /not professional software developer employment/);
  assert.match(getBotResponse('About Kyle'), /QA intern at Oltek/);
  assert.match(getBotResponse('What is his internship salary?'), /not confirmed/);
});


test('featured projects have complete screenshot galleries and public links use HTTPS', () => {
  const featured = projects.filter(p => p.images);
  assert.equal(featured.length, 6);
  for (const project of featured) {
    assert.ok(project.images.length >= 2);
    for (const [file, caption] of project.images) {
      assert.ok(caption);
      assert.ok(existsSync(new URL('../public/projects/' + file + '.webp', import.meta.url)), file);
    }
    for (const link of [project.github, project.demo].filter(Boolean)) {
      assert.equal(new URL(link).protocol, 'https:');
    }
  }
});

test('chat explains the capstone and handles private project links', () => {
  assert.match(getBotResponse('What was the capstone?'), /BisaQuest.*Cebuano/);
  assert.match(getBotResponse('TechnoServe'), /service hours/);
  assert.doesNotMatch(getBotResponse('TechnoServe'), /undefined|null|github.com|onrender/);
  assert.match(getBotResponse('Testigo'), /Playwright/);
});

test('Gymora and Sukli POS are featured and discoverable in chat', () => {
  const featured = projects.filter(p => p.images).map(p => p.title);
  assert.ok(featured.includes('Gymora'));
  assert.ok(featured.includes('Sukli POS'));
  assert.match(getBotResponse('Gymora'), /gymora-website/);
  assert.doesNotMatch(getBotResponse('Gymora'), /github\.com\/Nagazta\/Gymora/i);
  assert.match(getBotResponse('Tell me about Sukli'), /Sukli POS.*stock/);
});

test('confirmed employment, graduation and lab information', () => {
  assert.match(getBotResponse('Oltek'), /Postman/);
  assert.match(getBotResponse('Graduation'), /January 30, 2027/);
  assert.match(getBotResponse('QA lab'), /k6/);
  assert.match(getBotResponse('Availability'), /Cebu/);
});

test('each featured project has an addressable study with a workflow and evidence', () => {
  assert.deepEqual(studies.map(s => s.slug), ['testigo', 'sukli-pos', 'gymora', 'bisaquest', 'technoserve', 'motolakbay']);
  assert.deepEqual(new Set(studies.map(s => s.id)), new Set(projects.filter(p => p.images).map(p => p.id)));
  for (const study of studies) {
    assert.ok(study.flow.length && study.contribution && study.decision && study.result && study.takeaway);
  }
});

test('recorded automated comparison isolates the four seeded failures', () => {
  assert.equal(checks.length, 8);
  assert.deepEqual(checks.filter(([, expected, observed]) => expected !== observed).map(([name]) => name),
    ['Available inventory', 'Two-seat quote', 'Concurrent inventory reads', 'Booking preview']);
});

test('lab downloads and résumé are included', () => {
  const files = artifacts.flatMap(([, , , links]) => links.map(([, file]) => '/lab/' + file));
  assert.equal(files.length, 5);
  for (const path of [profile.resume, ...files]) {
    assert.ok(existsSync(new URL('../public' + path, import.meta.url)), path);
  }
});

test('Oltek questions describe both projects without naming client work', () => {
  const reply = getBotResponse('What projects is Kyle testing at Oltek?');
  for (const term of ['two ongoing projects', 'confidential', 'planning', 'smoke', 'regression', 'Postman', 'automated', 'tickets', 'developers']) {
    assert.ok(reply.toLowerCase().includes(term.toLowerCase()), term);
  }
  for (const project of projects) assert.ok(!reply.includes(project.title));
});
