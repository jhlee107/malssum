"""Convert the official OTB Korean language pack to a local, attributed parallel-text asset."""
from pathlib import Path
from hashlib import sha256
import json
import re
import sys
import zipfile

root = Path(__file__).resolve().parent
EN = json.loads((root / 'dist/index.html').read_text().split('id="bible-data">', 1)[1].split('</script>', 1)[0])
book_names = dict(re.findall(r'\["([A-Z0-9]{3})","([가-힣]+)","[^"]+","[A-Za-z0-9 ]+"', (root / 'dist/app.js').read_text().split('const notes=', 1)[0]))
book_codes = list(book_names)
assert len(book_names) == 66 and set(book_codes) == set(EN)
ch_pat = r'(\d{2})\.([^/]+)/json/([^/]+)-(\d+)\.json'
ko, headings = {}, {}
with zipfile.ZipFile(sys.argv[1]) as arc:
    for filename in arc.namelist():
        match = re.fullmatch(ch_pat, filename)
        if not match:
            continue
        n, book, _, c = match.groups()
        code, chapter = book_codes[int(n)-1], str(int(c))
        source = json.loads(arc.read(filename))
        assert book_names[code] == book or (code,book)==('LUK','루가복음'), filename
        alternate = {'사무엘상':'1 사무엘','사무엘하':'2 사무엘','열왕기하':'2 열왕기',
                     '예레미야애가':'예레미야 애가','루가복음':'누가복음'}
        if (code,chapter)==('HAG','2') and source['book']=='하박국':
            # The pack mislabels its internal header; the manifest, path and first verse identify Haggai.
            assert '선지자 학개' in source['verses'][0]['text'][0], filename
        else:
            assert source['book'] in (book, alternate.get(book)), filename
        assert str(source['chapter']) == chapter and chapter in EN[code], filename
        verses = ko.setdefault(code, {})
        assert chapter not in verses, filename
        dest = verses[chapter] = {}
        pending = []
        for row in source['verses']:
            lines = [re.sub(r'^>\s*', '', line) for line in row['text']]
            if 'verse' not in row:
                pending.extend(t for t in lines if t.strip() and t!='---')
                continue
            v = row['verse']
            assert isinstance(v, int) and v>0 and str(v) not in dest, (filename, v)
            dest[str(v)] = '\n'.join(lines)
            if pending:
                headings.setdefault(code, {}).setdefault(chapter, {})[str(v)] = '\n'.join(pending)
                pending.clear()
        assert not pending, (filename, pending)

assert len(ko)==66 and sum(map(len,ko.values()))==1189
assert all(set(ko[b])==set(EN[b]) for b in ko)
discrepancies={(b,c) for b, bk in ko.items() for c, ch in bk.items() if set(EN[b][c])!=set(ch)}
assert discrepancies=={('ROM','14'),('ROM','16'),('3JN','1')}, discrepancies
both=sum(len(ch) for bk in ko.values() for ch in bk.values())
assert both==31103
assert '목자' in ko['PSA']['23']['1'] and '사랑' in ko['JHN']['3']['16']
def encoded(a):
    return json.dumps(a, ensure_ascii=False, separators=(',',':')).replace('<',r'\u003c')
out = '/* Open Translation Bible (OTB), Korean, OpenBible.uk. CC BY-SA 4.0.\n'
out += '   Source: https://api.openbible.uk/ko-KR.zip\n'
out += '   License: https://creativecommons.org/licenses/by-sa/4.0/\n'
out += '   Changes: JSON structure, Markdown quote markers and section separators removed. */\n'
out += 'window.MALSSUM_OTB_KO = '+encoded({'verses':ko,'headings':headings})+';\n'
(root/'dist/korean-otb.js').write_text(out)
print('Source SHA-256:',sha256(Path(sys.argv[1]).read_bytes()).hexdigest())
print('66 books / 1189 chapters /',both,'numbered verses; numbered variants:',sorted(discrepancies))
