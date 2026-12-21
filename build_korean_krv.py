"""Build dist/korean-krv.js from the Korean Revised Version (개역한글판, 1961) JSON.

Usage:
    python3 build_korean_krv.py /path/to/Bible-krv

Source: https://github.com/yuhwan/Bible-krv (books.json + one JSON file per book).
성경전서 개역한글판 (대한성서공회, 1961) — 저작재산권 만료. The verse text is kept
unchanged; only the JSON structure is reorganised into verse-keyed objects.
"""
from pathlib import Path
import json
import re
import sys

root = Path(__file__).resolve().parent
src = Path(sys.argv[1] if len(sys.argv) > 1 else root / "Bible-krv")

app = (root / "dist/app.js").read_text(encoding="utf-8")
book_names = dict(
    re.findall(r'\["([A-Z0-9]{3})","([가-힣]+)","[^"]+","[A-Za-z0-9 ]+"', app.split("const notes=", 1)[0])
)
assert len(book_names) == 66, len(book_names)

books = json.loads((src / "books.json").read_text(encoding="utf-8"))
assert len(books) == 66, len(books)
alternate = {"요한일서": "요한1서", "요한이서": "요한2서", "요한삼서": "요한3서"}

kr = {}
for index, (code, name) in enumerate(book_names.items()):
    filename = books[index]
    source = json.loads((src / f"{filename}.json").read_text(encoding="utf-8"))
    assert source["book"] == filename, filename
    assert alternate.get(name, name) == filename, (name, filename)
    chapters = {}
    for chapter in source["chapters"]:
        c = str(chapter["chapter"])
        assert c not in chapters, (code, c)
        verses = {}
        for row in chapter["verses"]:
            v = str(row["verse"])
            assert v not in verses, (code, c, v)
            text = row["text"]
            assert isinstance(text, str) and text.strip(), (code, c, v)
            verses[v] = text
        chapters[c] = verses
    kr[code] = chapters

assert len(kr) == 66
chapters_total = sum(len(chs) for chs in kr.values())
verses_total = sum(len(ch) for chs in kr.values() for ch in chs.values())
assert chapters_total == 1189, chapters_total
assert verses_total == 31102, verses_total
assert kr["GEN"]["1"]["1"] == "태초에 하나님이 천지를 창조하시니라"
assert "여호와는 나의 목자시니 내가 부족함이 없으리로다" in kr["PSA"]["23"]["1"]
assert "하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니" in kr["JHN"]["3"]["16"]
assert kr["PSA"]["23"]["4"].startswith("내가 사망의 음침한 골짜기로 다닐지라도")

blob = json.dumps({"verses": kr}, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
header = (
    "/* 성경전서 개역한글판 (대한성서공회, 1961 · 저작재산권 만료).\n"
    "   Source: https://github.com/yuhwan/Bible-krv (66 book JSON files)\n"
    "   Changes: JSON structure reorganised into verse-keyed objects; verse text unchanged. */\n"
)
(root / "dist/korean-krv.js").write_text(header + "window.MALSSUM_KRV_KO=" + blob + ";\n", encoding="utf-8")
print(
    f"KRV: {len(kr)} books / {chapters_total} chapters / {verses_total} verses -> "
    f"dist/korean-krv.js ({(root / 'dist/korean-krv.js').stat().st_size} bytes)"
)
