"""
Remove hardcoded fake star ratings block from all store StoreCouponsContent.tsx files.
"""
import re
from pathlib import Path

ROOT = Path(__file__).parent.parent / "app" / "stores"
files = sorted(ROOT.glob("**/_components/StoreCouponsContent.tsx"))

# Full block still intact (stars + both spans + closing div)
full_block = re.compile(
    r'\n[ \t]*<div className="flex items-center gap-1\.5 mb-3">.*?</div>\s*</div>',
    re.DOTALL
)

# Leftover: number span + ratings span (single or multi-line) + orphaned </div>
leftover = re.compile(
    r'\n[ \t]*<span[^>]*>\d+[\.,]\d+</span>\n[ \t]*<span[^>]*>[\s\S]*?Ratings\)[\s\S]*?</span>\n[ \t]*</div>'
)

changed = []
for path in files:
    content = path.read_text(encoding="utf-8")
    if "Ratings)" not in content:
        continue
    original = content
    content = full_block.sub('', content)
    content = leftover.sub('', content)
    if content != original:
        path.write_text(content, encoding="utf-8")
        changed.append(path.parts[-3])

print(f"Changed: {len(changed)} files")
remaining = [p for p in files if "Ratings)" in p.read_text(encoding="utf-8")]
print(f"Still has Ratings): {len(remaining)} files")
for p in remaining:
    print(f"  - {p.parts[-3]}")
