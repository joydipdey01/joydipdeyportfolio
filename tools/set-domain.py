"""Use after deploying if your Vercel address differs: python tools/set-domain.py https://your-name.vercel.app"""
import sys, pathlib
new = sys.argv[1].rstrip("/")
root = pathlib.Path(__file__).resolve().parent.parent
mark = root / "tools" / "domain.txt"
old = mark.read_text().strip()
for n in ["index.html", "robots.txt", "sitemap.xml", "llms.txt", "llm.txt"]:
    f = root / n
    f.write_text(f.read_text(encoding="utf-8").replace(old, new), encoding="utf-8")
mark.write_text(new)
print("Updated", old, "->", new, "(the link inside the resume PDF does not change)")
