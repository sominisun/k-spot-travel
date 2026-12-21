import assert from 'node:assert/strict';

const base = process.env.EDITION_QA_BASE_URL ?? 'http://localhost:3002';
const cases = [
  ['', 'RAIN / SUNDAY'],
  ['?plan_b=rain', 'RAIN / SUNDAY'],
  ['?plan_b=late', 'LATE START'],
  ['?plan_b=tired', 'LOW ENERGY'],
  ['?plan_b=unknown', 'RAIN / SUNDAY'],
  ['?plan_b=late&plan_b=tired', 'RAIN / SUNDAY'],
];
for (const [query, expected] of cases) {
  const response = await fetch(new URL(`/en/editions/old-seoul-on-screen${query}`, base));
  assert.equal(response.status, 200, `HTTP response for ${query}`);
  const html = await response.text();
  const pressed = [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)]
    .filter((match) => /aria-pressed="true"/.test(match[1]))
    .map((match) => match[2].replace(/<[^>]*>/g, '').trim());
  assert.deepEqual(pressed, [expected], `First server HTML selection for ${query || 'default'}`);
  const map = [...html.matchAll(/<svg\b[^>]*aria-label="([^"]*)"/g)]
    .find((match) => match[1].includes('Geographic overview'));
  assert.ok(map?.[1].startsWith(`${expected}.`), `First map matches choice for ${query}`);
  console.log(`PASS: initial button and map — ${query || 'default'} — ${expected}`);
}
