"""Keeps index.html pointing at the current versions of its script files.

index.html loads content.js (question cards), content-extra.js (exam-skills material and card
explanations) and extras.js (games, 12-mark practice, mocks, parent mode) with ?v=<hash>.
After any change to one of those files run:

    python3 tools/stamp-content.py

which updates the hashes. A new hash means students' browsers fetch the new copy
straight away instead of using an old cached one.
"""
import hashlib, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
index = root / "index.html"
html = index.read_text(encoding="utf8")
for name in ["content.js", "content-extra.js", "extras.js"]:
    h = hashlib.sha256((root / name).read_bytes()).hexdigest()[:10]
    html, n = re.subn(re.escape(name) + r'\?v=[0-9A-Za-z_]*', f'{name}?v={h}', html)
    assert n == 1, f"{name} not found in index.html"
    print(name, "version", h)
index.write_text(html, encoding="utf8")
