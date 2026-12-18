"""Build the essay pages for ux8.in from the article sources.

Usage: python3 scripts/build_essays.py /path/to/blog-articles

Reads series-2/source/0NN.md (Canon 001-033) and new/source/0NN.md (first
series 011-020), writes cleaned Markdown to public/essays/<slug>.md, images
to public/essays/img/, and the index to src/app/data/essays.ts.
"""
import json, re, sys, unicodedata
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1])
OUT_MD = ROOT / "public/essays"
OUT_IMG = OUT_MD / "img"
AREA_NAME = {"teal": "Public & national systems", "saffron": "Indic frameworks", "sky": "Teaching",
             "lime": "Land, place & making", "violet": "AI & technology", "coral": "Play"}
CANON = {'001':'teal','002':'sky','003':'sky','004':'saffron','005':'teal','006':'teal','007':'teal','008':'saffron','009':'saffron','010':'lime',
'011':'lime','012':'lime','013':'lime','014':'saffron','015':'violet','016':'violet','017':'teal','018':'saffron','019':'violet','020':'saffron',
'021':'saffron','022':'lime','023':'coral','024':'sky','025':'violet','026':'coral','027':'violet','028':'saffron',
'029':'teal','030':'teal','031':'teal','032':'violet','033':'teal'}
FIRST = {'011':'lime','012':'coral','013':'lime','014':'sky','015':'saffron','016':'violet','017':'saffron','018':'coral','019':'sky','020':'sky'}
BRIEFS = []
MONTHS = {m: i for i, m in enumerate(["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST",
          "SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"], 1)}

def image(src_dir: Path, rel: str) -> str:
    src = src_dir / rel
    name = src.stem + ".jpg"
    dst = OUT_IMG / name
    if not dst.exists():
        im = Image.open(src).convert("RGB")
        if im.width > 1400:
            im = im.resize((1400, round(im.height * 1400 / im.width)))
        im.save(dst, quality=82)
    return f"/essays/img/{name}"

def convert(path: Path, series: str, num: str, area: str):
    head, body = path.read_text().split("\n---\n", 1)
    meta = dict(l.split(": ", 1) for l in head.splitlines() if ": " in l)
    slug = meta["slug"].split("_", 1)[1].lower()
    src_dir = path.parent
    out, box, cover = [], None, None
    for line in body.splitlines():
        s = line.strip()
        if s.startswith("*[Placeholder"):
            continue  # Vibhav's story placeholders stay out of the published text
        if s.startswith("## "):
            if box:
                out.append(":::"); box = None
            parts = [p.strip() for p in s[3:].split("|")]
            if parts[0] == "FIRST PRINCIPLES":
                out.append(f":::principles From first principles: {parts[1]}"); box = "p"; continue
            if parts[0] == "THE BRIEF":
                out.append(f":::brief The brief: {parts[1]}"); box = "b"; continue
            if parts[0] == "SOURCES":
                out.append("## Sources"); continue
            out.append(f"## {parts[0]} · {parts[1]}" if len(parts) > 1 else s)
            for p in parts[2:]:
                if p.startswith("img:"):
                    url = image(src_dir, p[4:].split("#")[0]); cover = cover or url
                    out.append(""); out.append(f"![]({url})")
            continue
        m = re.match(r"\[\[IMG (.+?)\]\]", s)
        if m:
            url = image(src_dir, m.group(1)); cover = cover or url
            out.append(f"![]({url})"); continue
        m = re.match(r"\[\[CASE (.+?)\]\]", s)
        if m:
            out.append(f":::case Case study: {m.group(1)}"); continue
        if s == "[[/CASE]]":
            out.append(":::"); continue
        if s.startswith("SRC: "):
            line = "*" + s[5:] + "*"
        if s.startswith("CLOSE: "):
            if box:  # the closing note sits after the brief, outside its box
                out.append(":::"); out.append(""); box = None
            line = s[7:]
        out.append(line)
    if box:
        out.append(":::")
    md = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n"
    (OUT_MD / f"{slug}.md").write_text(md)
    d = meta["date"].split("·")[0].split()
    date = f"{d[2]}-{MONTHS[d[1]]:02d}-{int(d[0]):02d}"
    words = len(re.sub(r"[#*\[\]()!:]", " ", md).split())
    for i, m in enumerate(re.finditer(r"^:::brief The brief: (.+?)\n(.*?)^:::$", md, re.S | re.M)):
        title, text = m.group(1), m.group(2)
        pm = re.match(r"(.*) \(([^)]+)\)$", title)
        field = lambda name: (re.search(r"\*\*" + name + r"\.\*\* (.+)", text) or [None, ""])[1].strip()
        weeks = re.search(r"(\d+)-week", field("As a teaching brief"))
        BRIEFS.append({"id": f"{slug}-brief-{i + 1}", "title": pm.group(1) if pm else title,
                       "place": pm.group(2) if pm else "", "essaySlug": slug, "essayTitle": meta["title"],
                       "area": area, "weeks": int(weeks.group(1)) if weeks else 0,
                       "question": field("Design question"), "make": field("What you would make"),
                       "user": field("The user who cannot leave")})
    return {"slug": slug, "number": f"{series} {num}", "title": meta["title"], "excerpt": meta["subtitle"],
            "date": date, "readTime": f"{max(1, round(words / 230))} min read", "area": area,
            "category": AREA_NAME[area], "image": cover or ""}

def main():
    OUT_IMG.mkdir(parents=True, exist_ok=True)
    for f in OUT_MD.glob("*.md"):
        f.unlink()
    items = [convert(SRC / f"series-2/source/{n}.md", "Canon", n, a) for n, a in CANON.items()]
    items += [convert(SRC / f"new/source/{n}.md", "Series 1", n, a) for n, a in FIRST.items()]
    items.sort(key=lambda e: (e["date"], e["number"]), reverse=True)
    ts = ("// Generated by scripts/build_essays.py. Do not edit by hand.\n"
          "export interface Essay {\n  slug: string;\n  number: string;\n  title: string;\n  excerpt: string;\n"
          "  date: string;\n  readTime: string;\n  area: string;\n  category: string;\n  image: string;\n}\n\n"
          f"export const essays: Essay[] = {json.dumps(items, ensure_ascii=False, indent=2)};\n\n"
          "export interface StudioBrief {\n  id: string;\n  title: string;\n  place: string;\n  essaySlug: string;\n"
          "  essayTitle: string;\n  area: string;\n  weeks: number;\n  question: string;\n  make: string;\n  user: string;\n}\n\n"
          f"export const studioBriefs: StudioBrief[] = {json.dumps(BRIEFS, ensure_ascii=False, indent=2)};\n")
    (ROOT / "src/app/data/essays.ts").write_text(ts)
    print(len(items), "essays,", len(BRIEFS), "briefs")

main()
