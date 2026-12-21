import test from 'node:test';
import assert from 'node:assert/strict';
import { lensRouteStops, oldSeoulChoiceMatch } from '../src/lib/lens-route.ts';
const place = (slug, more = {}) => ({ slug, region: 'seoul', lat: 37.57, lng: 126.99, visitability: 'public', ...more });
const experience = (id, slug, isOptional = false) => ({ id, placeSlug: slug, isOptional });
const lens = {
  places: [place('gwangjang-market'), place('bukchon-hanok-village'), place('namsan')],
  experiences: [experience('market','gwangjang-market'), experience('bukchon','bukchon-hanok-village'), experience('tower','namsan',true)],
};
test('visit order follows the selected day rather than the catalog order', () => {
  assert.deepEqual(lensRouteStops(lens,{experienceIds:['bukchon','market']}).map(s=>s.place.slug), ['bukchon-hanok-village','gwangjang-market']);
});
test('optional stops retain their separate-visit status', () => {
  const stops=lensRouteStops(lens,{experienceIds:['market','tower']});
  assert.deepEqual(stops.filter(s=>!s.experience.isOptional).map(s=>s.place.slug), ['gwangjang-market']);
  assert.equal(stops[1].experience.isOptional,true);
});
test('duplicate, unknown, private and unmapped destinations are not plotted', () => {
  const extra={places:[...lens.places,place('private',{visitability:'not-visitable'}),place('unmapped',{lat:undefined}),place('invalid',{lat:200})],experiences:[...lens.experiences,experience('private','private'),experience('unmapped','unmapped'),experience('invalid','invalid')]};
  assert.deepEqual(lensRouteStops(extra,{experienceIds:['market','market','missing','private','unmapped','invalid']}).map(s=>s.place.slug),['gwangjang-market']);
});
test('sharing Seoul alone or an optional paid-route stop is not a product match', () => {
  assert.equal(oldSeoulChoiceMatch(lens,{experienceIds:['tower']}),undefined);
  assert.equal(oldSeoulChoiceMatch({...lens,experiences:[experience('tower','namsan')]},{experienceIds:['tower']}),undefined);
  assert.equal(oldSeoulChoiceMatch(lens,{experienceIds:['market']})?.slug,'gwangjang-market');
});
test('a different-region core stop blocks the Seoul suggestion even without coordinates', () => {
  const extra={places:[...lens.places,place('jeju',{region:'jeju',lat:undefined})],experiences:[...lens.experiences,experience('jeju','jeju')]};
  assert.equal(oldSeoulChoiceMatch(extra,{experienceIds:['market','jeju']}),undefined);
});
