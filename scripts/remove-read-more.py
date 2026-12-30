"""
Remove the Read More / Read Less section from all store StoreCouponsContent.tsx files.

Removes:
  1. const [isReadMore, setIsReadMore] = useState(false);
  2. Outer wrapper div with !isReadMore conditional className (single-line and multi-line)
  3. Gradient fade {!isReadMore && (<div ... />)} blocks
  4. The Read More / Read Less <button> containing setIsReadMore

Skips: 1800-flowers-promo-code (already fixed manually)
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent / "app" / "stores"
SKIP = {"1800-flowers-promo-code"}

files = sorted(ROOT.glob("**/_components/StoreCouponsContent.tsx"))
changed_files = []

for path in files:
    store = path.parts[-3]
    if store in SKIP:
        continue

    content = path.read_text(encoding="utf-8")
    if "isReadMore" not in content:
        continue

    original = content

    # 1. Remove state declaration line (handles extra whitespace variants too)
    content = re.sub(
        r"[ \t]*const \[isReadMore, setIsReadMore\]\s*= useState\(false\);\n",
        "",
        content,
    )

    # 2a. Template-literal div: className={`BASE ${!isReadMore ? 'max-h-[...] overflow-hidden' : ''}`}
    content = re.sub(
        r'className=\{`([^`$]*)\$\{!isReadMore \? \'[^\']*\' : \'\'\}`\}',
        r'className="\1"',
        content,
    )
    # Trim trailing space in extracted BASE class if any
    content = re.sub(r'className="([^"]*) "', r'className="\1"', content)

    # 2b. Single-line div: className={cn("BASE", !isReadMore && "max-h-[...]  overflow-hidden")}
    content = re.sub(
        r'className=\{cn\("([^"]*)",\s*!isReadMore\s*&&\s*"[^"]*"\)\}',
        r'className="\1"',
        content,
    )

    # 2b. Multi-line div (amazon-style):
    #   className={cn(
    #     "BASE",
    #     !isReadMore && "max-h-[...]  overflow-hidden"
    #   )}
    content = re.sub(
        r'className=\{cn\(\s*\n\s*"([^"]*)"\s*,\s*\n\s*!isReadMore[^\n]*\n\s*\)\}',
        r'className="\1"',
        content,
    )

    # 2c. Collapse leftover multi-line <div\n  className="..."\n> → <div className="...">
    content = re.sub(
        r"<div\s*\n\s*(className=\"[^\"]*\")\s*\n\s*>",
        r"<div \1>",
        content,
    )

    # 3. Remove gradient fade block: {!isReadMore && (<div ... />)}
    content = re.sub(
        r"\n[ \t]*\{!isReadMore && \(\n[ \t]*<div[^\n]*/>\n[ \t]*\)\}",
        "",
        content,
    )

    # 4. Remove the Read More / Read Less button (only the one with setIsReadMore)
    content = re.sub(
        r"\n[ \t]*<button[\s\S]*?</button>",
        lambda m: "" if "setIsReadMore" in m.group() else m.group(),
        content,
    )

    if content != original:
        path.write_text(content, encoding="utf-8")
        changed_files.append(store)

print(f"Changed {len(changed_files)} file(s):")
for s in changed_files:
    print(f"  {s}")
