#!/usr/bin/env node
// Lessons store: every bug that escapes to QA is logged, and the ones that
// would help a different future ticket become short rules. Plans, tests and
// self-checks then load only the rules that match what they touch.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'lessons');
const ESCAPES = path.join(DIR, 'escapes.jsonl');
const AREAS = ['ui', 'i18n', 'tests', 'process'];
const CAUSES = ['spec-gap', 'missing-test', 'weak-test', 'review-miss', 'demo-miss', 'environment', 'pre-existing'];

const [cmd, ...rest] = process.argv.slice(2);
const flags = {};
const args = [];
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith('--')) flags[rest[i].slice(2)] = rest[++i];
  else args.push(rest[i]);
}

function load() {
  const lessons = [];
  for (const area of AREAS) {
    const file = path.join(DIR, `${area}.md`);
    if (!fs.existsSync(file)) continue;
    for (const block of fs.readFileSync(file, 'utf8').split(/\n(?=### L-)/).slice(1)) {
      const [head, ...lines] = block.trim().split('\n');
      const [, id, title] = head.match(/### (L-\d+) · (.*)/);
      const field = (name) => (lines.find((l) => l.startsWith(`- ${name}:`)) ?? '').replace(`- ${name}:`, '').trim();
      lessons.push({ id, title, area, cause: field('cause'), paths: field('paths'), check: field('check'), seen: field('seen') });
    }
  }
  return lessons;
}

const globToRe = (g) => new RegExp('^' + g.trim().replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '§').replace(/\*/g, '[^/]*').replace(/§/g, '.*') + '$');
const show = (l) => `${l.id} · ${l.title}  [${l.area}, ${l.cause}]\n    check: ${l.check}`;
const need = (...names) => names.forEach((n) => { if (!flags[n]) { console.error(`missing --${n}`); process.exit(1); } });
const logEscape = (entry) => fs.appendFileSync(ESCAPES, JSON.stringify({ at: new Date().toISOString(), ...entry }) + '\n');

const lessons = load();

switch (cmd) {
  case 'for': {
    const areas = flags.area ? flags.area.split(',') : null;
    const hits = lessons.filter((l) =>
      areas ? areas.includes(l.area) || l.area === 'process'
            : l.paths === '-' || args.some((f) => l.paths.split(',').some((g) => globToRe(g).test(f))));
    console.log(hits.length ? hits.map(show).join('\n') : 'no matching lessons');
    break;
  }
  case 'search': {
    const words = args.map((w) => w.toLowerCase());
    const hits = lessons.filter((l) => words.some((w) => `${l.title} ${l.check}`.toLowerCase().includes(w)));
    console.log(hits.length ? hits.map(show).join('\n') : 'nothing found');
    break;
  }
  case 'add': {
    need('area', 'cause', 'title', 'check', 'why', 'ticket');
    if (!AREAS.includes(flags.area) || !CAUSES.includes(flags.cause)) { console.error(`area: ${AREAS} · cause: ${CAUSES}`); process.exit(1); }
    const next = 'L-' + String(Math.max(0, ...lessons.map((l) => +l.id.slice(2))) + 1).padStart(3, '0');
    const block = `\n### ${next} · ${flags.title}\n- cause: ${flags.cause}\n- paths: ${flags.paths ?? '-'}\n- check: ${flags.check}\n- why: ${flags.ticket} — ${flags.why}\n- seen: ${flags.ticket}\n`;
    fs.appendFileSync(path.join(DIR, `${flags.area}.md`), block);
    logEscape({ ticket: flags.ticket, cause: flags.cause, lesson: next, why: flags.why });
    console.log(`added ${next} to ${flags.area}.md`);
    break;
  }
  case 'escape': {
    need('ticket', 'cause', 'why');
    logEscape({ ticket: flags.ticket, cause: flags.cause, lesson: flags.lesson ?? null, why: flags.why });
    console.log('escape logged');
    break;
  }
  case 'stats': {
    const esc = fs.existsSync(ESCAPES) ? fs.readFileSync(ESCAPES, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : [];
    const by = esc.reduce((m, e) => ((m[e.cause] = (m[e.cause] ?? 0) + 1), m), {});
    console.log(`${esc.length} escapes → ${lessons.length} rules`);
    for (const [c, n] of Object.entries(by).sort((a, b) => b[1] - a[1])) console.log(`  ${c.padEnd(13)} ${n}`);
    break;
  }
  default:
    console.log('usage: lessons.mjs for --area <a,b> | for <files…> | search <words…> | add … | escape … | stats');
}
