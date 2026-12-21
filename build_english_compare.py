"""Build dist/english-compare.js from the eBible.org BSB and KJV VPL archives.

Usage:
    python3 build_english_compare.py /path/to/engbsb_vpl.zip /path/to/eng-kjv2006_vpl.zip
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
LINE = re.compile(r"([A-Z0-9]{3}) (\d+):(\d+) (.*)")


def load_zip(path, txt_name, strip_pilcrow=False):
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
        assert text, (b, c, v)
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
    assert "In the beginning God created the heaven" in data["GEN"]["1"]["1"]
    assert "shepherd" in data["PSA"]["23"]["1"]
    assert "God so loved the world" in data["JHN"]["3"]["16"]
    # BSB/KJV keep the doxology in Romans 16 while WEB also carries it at 14:24-26.
    assert "16" in data["ROM"] and "27" in data["ROM"]["16"]
    return chapters, verses


def main():
    bsb_zip = sys.argv[1] if len(sys.argv) > 1 else str(root / "engbsb_vpl.zip")
    kjv_zip = sys.argv[2] if len(sys.argv) > 2 else str(root / "eng-kjv2006_vpl.zip")
    bsb = load_zip(bsb_zip, "engbsb_vpl.txt")
    kjv = load_zip(kjv_zip, "eng-kjv2006_vpl.txt", strip_pilcrow=True)
    bsb_stats = check("BSB", bsb, 31086)
    kjv_stats = check("KJV", kjv, 31102)
    assert set(bsb) == set(kjv) and len(bsb) == 66

    payload = {"bsb": bsb, "kjv": kjv}
    blob = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    out = root / "dist" / "english-compare.js"
    header = (
        "// English comparison editions (Public Domain): "
        "BSB = Berean Standard Bible (eBible.org engbsb_vpl.zip); "
        "KJV = King James Version 1769 (eBible.org eng-kjv2006_vpl.zip). "
        "Built by build_english_compare.py; verse keys match bible-data.\n"
    )
    out.write_text(header + "window.MALSSUM_EN_COMPARE=" + blob + ";\n", encoding="utf-8")
    print("BSB", bsb_stats, "KJV", kjv_stats, "->", out, out.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
