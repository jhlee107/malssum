"""Build source-linked WEB translation notes and public-domain MHCC study text."""
from pathlib import Path
import html
import json
import re
import struct
import sys
import xml.etree.ElementTree as ET
import zipfile
import zlib

ROOT = Path(__file__).resolve().parent
page = (ROOT / "dist/index.html").read_text()
data = json.loads(page.split('id="bible-data">', 1)[1].split('</script>', 1)[0])
codes = """
GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL
MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV
""".split()
osis = """
Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal
Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev
""".split()
bm = dict(zip(osis, codes, strict=True))
assert set(codes) == set(data), "66-book corpus required"

def parse_web(path):
    out = {}
    with zipfile.ZipFile(path) as z, z.open("engwebp_usfx.xml") as f:
        root = ET.parse(f).getroot()
    for book in root.findall('book'):
        b=book.get('id')
        if b not in data:
            continue
        c=v=None
        for elem in book.iter():
            if elem.tag=="c":
                c=elem.get('id')
                v=None
            elif elem.tag=="v":
                v=elem.get('id')
            elif elem.tag in ("f","x"):
                kind="f" if elem.tag=="f" else "x"
                origin=elem.findtext("fr" if kind=="f" else "xo","")
                m=re.fullmatch(r"\s*(\d+):(\d+)\s*",origin)
                cc,vv=m.groups() if m else (c,v)
                if cc not in data[b] or (vv != "0" and vv not in data[b][cc]):
                    continue
                text=" ".join(" ".join("".join(child.itertext()) for child in elem if child.tag not in ("fr","xo")).split())
                if text:
                    row=[int(cc),int(vv),kind,text]
                    bucket=out.setdefault(b,[])
                    if row not in bucket:
                        bucket.append(row)
    return out

def clean(raw):
    # OSIS is source data, never rendered as HTML. Omit publisher outline tables.
    raw=re.sub(r"<table\b.*?</table>"," ",raw,flags=re.S)
    raw=re.sub(r"<title\b[^>]*>.*?</title>"," ",raw,flags=re.S)
    raw=re.sub(r"<hi\b[^>]*>\s*Verses?\s+[\d–-]+\s*</hi>"," ",raw,flags=re.I)
    raw=re.sub(r'<div\b[^>]*type="x-p"[^>]*/>',"\n\n",raw)
    raw=html.unescape(re.sub(r"<[^>]+>","",raw))
    return "\n\n".join(t for l in raw.split("\n\n") if (t:=" ".join(l.split())))

def parse_mhcc(path):
    hits={}
    with zipfile.ZipFile(path) as z:
        assert "DistributionLicense=Public Domain" in z.read("mods.d/mhcc.conf").decode()
        for t in ("ot","nt"):
            p=f"modules/comments/zcom/mhcc/{t}."
            zipped=z.read(p+"bzz")
            blocks=[zlib.decompress(zipped[o:o+n]) for o,n,_ in struct.iter_unpack("<III",z.read(p+"bzs"))]
            rows=[blocks[k][i:i+n].decode() for k,i,n in struct.iter_unpack("<IIH",z.read(p+"bzv"))]
            bounds=[]
            for i,x in enumerate(rows):
                m=re.match(r'<chapter\b[^>]*\bsID="(\w+)\.(\d+)"',x)
                if m:
                    bounds.append((i,bm[m[1]],m[2]))
                elif re.match(r'<div canonical="true" osisID="\w+"',x):
                    bounds.append((i,None,None))
            bounds.append((len(rows),None,None))
            for (i,b,c),(end,_,__) in zip(bounds,bounds[1:]):
                if b is None:
                    continue
                assert c in data[b],(b,c)
                indexes={}
                for v,x in enumerate(rows[i+1:end],1):
                    if x.strip():
                        indexes.setdefault(x,[]).append(v)
                n=end-i-1
                safe=set(range(1,n+1))=={int(k) for k in data[b][c]}
                out=[]
                for x,vs in indexes.items():
                    s=clean(x)
                    if not s:
                        continue
                    if safe and len(indexes)>1 and vs==list(range(vs[0],vs[-1]+1)):
                        out.append([vs[0],vs[-1],s])
                    else:
                        out.append([0,0,s])
                if out: hits.setdefault(b,{})[c]=out
    return hits

f=parse_web(sys.argv[1]);m=parse_mhcc(sys.argv[2])
assert any(x[:3]==[1,1,"f"] and "Elohim" in x[3] for x in f["GEN"])
assert any(x[:3]==[1,23,"x"] and "40:3" in x[3] for x in f["JHN"])
assert "shepherd" in m["PSA"]["23"][0][2].lower()
assert any("vine" in row[2].lower() for row in m["JHN"]["15"])
print("missing chapters", [(b,c) for b,ch in data.items() for c in ch if c not in m.get(b,{})])
assert set(m)==set(data) and {(b,c) for b,cs in data.items() for c in cs if c not in m[b]}=={("LEV","19"),("PSA","108")}
for book,chapters in m.items():
    for ch,rows in chapters.items():
        for start,end,text in rows:
            assert start==end==0 or (str(start) in data[book][ch] and str(end) in data[book][ch])
out={"footnotes": f, "henry":m}
dest=ROOT / "dist/study-data.js"
dest.write_text("window.MALSSUM_STUDY = "+json.dumps(out,ensure_ascii=False,separators=(",",":")).replace("<","\\u003c")+";\n")
print({"books":len(m),"commentary_chapters":sum(len(x) for x in m.values()),"commentary_sections":sum(len(r) for a in m.values() for r in a.values()),"native_footnotes":sum(x[2]=="f" for a in f.values() for x in a),"cross_references":sum(x[2]=="x" for a in f.values() for x in a),"size":dest.stat().st_size})
