"""Build dist/english-compare.js from the eBible.org BSB, KJV and FBV VPL archives.

Usage:
    python3 build_english_compare.py /path/to/engbsb_vpl.zip /path/to/eng-kjv2006_vpl.zip /path/to/engfbv_vpl.zip
"""
from pathlib import Path
import json
import re
import sys
import zipfile

root = Path(__file__).resolve().parent

# eBible VPL book codes -> the codes used by bible-data (GEN..REV).
rename = dict(EZE="EZK", JOE="JOL", SOL="SNG", NAH="NAM", MAR="MRK", JOH="JHN", PHI="PHP", JAM="JAS")
rename.update({"1JO": "1JN", "2JO": "2JN", "3JO": "3JN"})

# eBible's VPL text: "GEN 1:1 In the beginning ..." one verse per line.
LINE = re.compile(r"([A-Z0-9]{3}) (\d+):(\d+) ?(.*)")


def load_zip(path, txt_name, strip_pilcrow=False, skip_empty=False):
    with zipfile.ZipFile(path) as z:
        lines = z.read(txt_name).decode("utf-8-sig").splitlines()
    data = {}
    for line in lines:
        if not line.strip():
            continue
        m = LINE.fullmatch(line)
        assert m, line[:80]
        b, c, v, text = m.groups()
        b = rename.get(b, b)
        if strip_pilcrow:
            # KJV VPL marks paragraph breaks with a pilcrow; it is layout, not verse text.
            text = text.replace("\u00b6 ", "").replace("\u00b6", "")
        text = text.strip()
        if not text:
            # FBV keeps the verse number for verses it omits (for example the 16 New
            # Testament verses absent from early manuscripts) with no text. Leave them
            # out so the app shows the same "not in this edition" note as BSB.
            assert skip_empty, (b, c, v)
            continue
        ch = data.setdefault(b, {}).setdefault(c, {})
        assert v not in ch, (b, c, v)
        ch[v] = text
    return data


def check(name, data, expected_verses):
    assert len(data) == 66, (name, len(data))
    chapters = sum(len(chs) for chs in data.values())
    verses = sum(len(ch) for chs in data.values() for ch in chs.values())
    assert chapters == 1189, (name, chapters)
    assert verses == expected_verses, (name, verses)
    assert re.search(r"In the beginning God created the heavens? and the earth", data["GEN"]["1"]["1"]), name
    assert "shepherd" in data["PSA"]["23"]["1"], name
    assert "God" in data["JHN"]["3"]["16"] and "loved the world" in data["JHN"]["3"]["16"], name
    for text in (t for chs in data.values() for ch in chs.values() for t in ch.values()):
        assert text.strip(), name
    # BSB/KJV/FBV keep the doxology in Romans 16 while WEB also carries it at 14:24-26.
    assert "16" in data["ROM"] and "27" in data["ROM"]["16"], name
    assert "Amen" in data["ROM"]["16"]["27"], name
    return chapters, verses


def main():
    bsb_zip = sys.argv[1] if len(sys.argv) > 1 else str(root / "engbsb_vpl.zip")
    kjv_zip = sys.argv[2] if len(sys.argv) > 2 else str(root / "eng-kjv2006_vpl.zip")
    fbv_zip = sys.argv[3] if len(sys.argv) > 3 else str(root / "engfbv_vpl.zip")
    bsb = load_zip(bsb_zip, "engbsb_vpl.txt")
    kjv = load_zip(kjv_zip, "eng-kjv2006_vpl.txt", strip_pilcrow=True)
    fbv = load_zip(fbv_zip, "engfbv_vpl.txt", skip_empty=True)
    bsb_stats = check("BSB", bsb, 31086)
    kjv_stats = check("KJV", kjv, 31102)
    fbv_stats = check("FBV", fbv, 31087)
    assert set(bsb) == set(kjv) == set(fbv) and len(bsb) == 66
    assert "4" not in fbv["JHN"]["5"], "FBV omits John 5:4 like BSB"
    assert "15" in fbv["3JN"]["1"], "FBV numbers 3 John 1:15 separately"

    payload = {"bsb": bsb, "kjv": kjv, "fbv": fbv}
    blob = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    out = root / "dist" / "english-compare.js"
    header = (
        "// English comparison editions: "
        "BSB = Berean Standard Bible (eBible.org engbsb_vpl.zip, Public Domain); "
        "KJV = King James Version 1769 (eBible.org eng-kjv2006_vpl.zip, Public Domain); "
        "FBV = Free Bible Version (eBible.org engfbv_vpl.zip, \u00a9 2018 Dr. Jonathan Gallagher, CC BY-SA 4.0). "
        "Built by build_english_compare.py; verse keys match bible-data.\n"
    )
    out.write_text(header + "window.MALSSUM_EN_COMPARE=" + blob + ";\n", encoding="utf-8")
    print("BSB", bsb_stats, "KJV", kjv_stats, "FBV", fbv_stats, "->", out, out.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
