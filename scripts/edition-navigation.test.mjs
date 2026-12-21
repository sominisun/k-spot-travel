import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, existsSync } from 'node:fs';
const edition = JSON.parse(readFileSync(new URL('../src/data/old-seoul-edition.json', import.meta.url)));
const lines = JSON.parse(readFileSync(new URL('../src/data/transit-lines.json', import.meta.url))).lines;

test('all alternatives account for every stop without keeping a skipped stop', () => {
 for (const alternative of edition.alternatives) {
  const { keptStops, skippedStops, rejoinStop, rejoinTime, finishStop, finishTime } = alternative.map;
  assert.deepEqual([...keptStops, ...skippedStops].sort(), [0, 1, 2, 3]);
  assert(keptStops.every(index => !skippedStops.includes(index)));
  if (rejoinStop !== null) {
   assert(keptStops.includes(rejoinStop));
   assert.equal(rejoinTime, edition.stops[rejoinStop].arrival);
  }
  assert(keptStops.includes(finishStop));
  assert.equal(finishTime, edition.stops[finishStop].depart);
 }
});

test('subway identifiers retain the verified color and source together', () => {
 assert.equal(lines['1'].label, 'Line 1');assert.equal(lines['1'].color, '#051D86');
 assert.equal(lines['3'].label, 'Line 3');assert.equal(lines['3'].color, '#FF6000');
 for (const line of Object.values(lines)) assert(line.asset.startsWith('https://smss.seoulmetro.co.kr/'));
});

test('visible handoff pins and times agree with the route being kept', () => {
 for (const plan of edition.alternatives) {
  const { map, handoff } = plan;
  const endIndex = Number(handoff.endPin) - 1;
  assert.equal(endIndex, map.rejoinStop ?? map.finishStop);
  assert.equal(handoff.endTime, map.rejoinTime ?? map.finishTime);
  assert(handoff.end.includes(handoff.endTime));
  assert(map.keptStops.includes(endIndex));
  if (handoff.startPin === 'M') assert(map.replacement);
  else if (handoff.startPin) assert(map.keptStops.includes(Number(handoff.startPin) - 1));
  for (const index of map.skippedStops) assert(handoff.skip.includes(String(index + 1).padStart(2, '0')));
 }
 const tired = edition.alternatives.find(plan => plan.id === 'tired');
 assert.equal(tired.handoff.startPin, null, 'shortening the day must not invent a new start');
 assert.equal(tired.handoff.endLabel, 'Finish');
 const late = edition.alternatives.find(plan => plan.id === 'late');
 assert.equal(late.handoff.startTime, '11:00');
 assert(late.shortGuard.includes('RAIN / SUNDAY'), 'Sunday must use the museum map, not the residential route');
});

test('entrance references have local assets, dates, author and license; context images stay distinct', () => {
 for (const stop of edition.stops) {
  const photo = stop.photo;
  assert(existsSync(new URL('../public' + photo.file, import.meta.url)));
  assert(photo.source.startsWith('https://commons.wikimedia.org/'));
  assert(photo.licenseUrl.startsWith('https://creativecommons.org/'));
  if (photo.role === 'entrance-reference') {
   assert(photo.capturedAt); assert(photo.artist); assert(photo.title); assert(photo.changes);
  } else assert.equal(photo.role, 'context-only');
 }
 assert.equal(edition.alternatives.find(a => a.id === 'rain').map.replacement.pointMeaning, 'Official place marker, not a surveyed gate');
});
