from pathlib import Path
import collections, json, re, sys, zipfile
root = Path(__file__).resolve().parent
rename = dict(EZE="EZK", JOE="JOL", SOL="SNG", NAH="NAM", MAR="MRK", JOH="JHN", PHI="PHP", JAM="JAS")
rename.update({"1JO":"1JN","2JO":"2JN","3JO":"3JN"})
with zipfile.ZipFile(sys.argv[1]) as z:
    lines = z.read("engwebp_vpl.txt").decode("utf-8-sig").splitlines()
data = {}
for line in lines:
    if not line.strip(): continue
    m = re.fullmatch(r"([A-Z0-9]{3}) (\d+):(\d+) (.*)", line)
    assert m, line[:70]
    b, c, v, t = m.groups()
    ch = data.setdefault(rename.get(b,b), {}).setdefault(c, {})
    assert v not in ch, (b,c,v)
    ch[v]=t
assert len(data) == 66
assert sum(len(x) for x in data.values()) == 1189
total = sum(len(x) for b in data.values() for x in b.values())
assert total > 31000
assert "you are with me" in data["PSA"]["23"]["4"]
assert "vine" in data["JHN"]["15"]["5"]
blob = json.dumps(data,ensure_ascii=False,separators=(",",":")).replace("<",r"\u003c")
fmt=(root/"index.template.html").read_text()
(root/"dist/index.html").write_text(fmt.replace("<!--DATA-->",'<script type="application/json" id="bible-data">'+blob+"</script>"))
print(len(data), "books", sum(len(x) for x in data.values()), "chapters", total, "verses")
