"""Verify the generated edition's offline navigation and shared content contract."""
import json
import re
from collections import Counter
from pathlib import Path

from pypdf import PdfReader

root = Path(__file__).resolve().parents[1]
edition = json.loads((root / 'src/data/old-seoul-edition.json').read_text())
reader = PdfReader(root / 'output/pdf' / edition['product']['downloadFilename'])
assert len(reader.pages) == 10
page_numbers = {page.indirect_reference.idnum: i + 1 for i, page in enumerate(reader.pages)}


def internal_targets(page, footer=False):
    result = []
    for ref in page.get('/Annots', []):
        annotation = ref.get_object()
        destination = annotation.get('/Dest')
        if destination is None:
            continue
        target = page_numbers[destination[0].idnum]
        rect = [float(value) for value in annotation['/Rect']]
        assert 0 <= rect[0] < rect[2] <= 360
        assert 0 <= rect[1] < rect[3] <= 720
        if (rect[3] <= 35) == footer:
            result.append(target)
    return result


normalize = lambda text: re.sub(r'\s+', ' ', text).strip()
for page in reader.pages:
    assert set(internal_targets(page, footer=True)) == {2, 3, 8, 9}
assert set(internal_targets(reader.pages[1])) == {3, 8, 9}
assert Counter(internal_targets(reader.pages[2])) == Counter({4: 2, 5: 2, 6: 2, 7: 2})
for number, target in [(4, 5), (5, 6), (6, 7), (7, 3)]:
    assert internal_targets(reader.pages[number - 1]) == [target]

help_text = normalize(reader.pages[1].extract_text())
for move in edition['offlineGuide']['moves']:
    assert normalize(move['label']) in help_text
    assert normalize(move['text']) in help_text
assert edition['offlineGuide']['museumAddress'] in help_text
assert 'need internet' in help_text
for i, stop in enumerate(edition['stops']):
    text = normalize(reader.pages[i + 3].extract_text())
    assert normalize(stop['hours']) in text
    assert normalize(stop['koreanName'] + ' · ' + stop['koreanAddress']) in text
plan_text = normalize(reader.pages[8].extract_text())
for plan in edition['alternatives']:
    handoff = plan['handoff']
    assert normalize(handoff['end']) in plan_text

print('PASS: 10 pages; 40 footer links; 8 map/list links; 4 next-stop links; offline moves, addresses and Plan B match shared data.')
