import os
import re
import urllib.request

CSS_URL = (
    "https://fonts.googleapis.com/css2?"
    "family=Cairo:wght@400;500;600;700;800&"
    "family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
)
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    )
}

out_dir = os.path.dirname(os.path.abspath(__file__))
req = urllib.request.Request(CSS_URL, headers=HEADERS)
with urllib.request.urlopen(req, timeout=30) as resp:
    css = resp.read().decode("utf-8")

blocks = re.split(r"(?=/\*[^*]*\*/\s*@font-face)", css)
new_blocks = []
counter = 0

for block in blocks:
    if "@font-face" not in block:
        continue
    subset_m = re.search(r"/\*\s*([a-zA-Z0-9_-]+)\s*\*/", block)
    subset = subset_m.group(1).lower() if subset_m else f"s{counter}"
    fam_m = re.search(r"font-family:\s*['\"]([^'\"]+)['\"]", block)
    fam = fam_m.group(1).lower().replace(" ", "-") if fam_m else "font"
    wt_m = re.search(r"font-weight:\s*(\d+)", block)
    wt = wt_m.group(1) if wt_m else "400"
    url_m = re.search(r"url\((https://[^)]+\.woff2)\)", block)
    if not url_m:
        new_blocks.append(block)
        continue

    font_url = url_m.group(1)
    counter += 1
    filename = f"{fam}-{wt}-{subset}-{counter}.woff2"
    filepath = os.path.join(out_dir, filename)
    f_req = urllib.request.Request(font_url, headers=HEADERS)
    with urllib.request.urlopen(f_req, timeout=30) as f_resp:
        with open(filepath, "wb") as f:
            f.write(f_resp.read())

    block = block.replace(font_url, filename)
    new_blocks.append(block)
    print(f"Downloaded {filename}")

fonts_css_path = os.path.join(out_dir, "fonts.css")
with open(fonts_css_path, "w", encoding="utf-8") as f:
    f.write("\n".join(new_blocks))
print(f"Wrote {fonts_css_path} ({counter} woff2 files)")
