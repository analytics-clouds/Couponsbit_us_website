#!/usr/bin/env python3
"""
Bumps the recurring SEO "freshness" date-stamp (e.g. "Aug 2026" / "August 2026")
across every store page's metadata title/description, openGraph/twitter fields,
JSON-LD, and SEO body copy — including offers.ts description text.

Only does two literal substring replacements per file:
  "<from-full> <from-year>" -> "<to-full> <to-year>"   (e.g. "August 2026" -> "September 2026")
  "<from-abbr> <from-year>" -> "<to-abbr> <to-year>"   (e.g. "Aug 2026" -> "Sep 2026")

Pass --to-year when the year also changes (e.g. December 2026 -> January 2027).
If --to-year is omitted it defaults to --year (same year).

Pass --offer-expiry to also replace every validTill value that contains the
from-month + from-year in offers.ts files, regardless of the day number or
format (e.g. "31 Dec 2026", "05 Dec 2026", "Dec 31, 2026" all become the
single supplied expiry string).

Scope: every page.tsx, _components/StoreCouponsContent.tsx, and
_components/offers.ts under app/stores/.
Never touches dates that include a day number outside validTill (real offer
promo dates won't match "<month> <year>" without a day).

Optional --modified-date YYYY-MM-DD also rewrites the value of every JSON-LD
`dateModified` in page.tsx files (only stores that have one).
datePublished is never touched.

Usage (same year):
  python scripts/update-seo-date.py --from-full August --from-abbr Aug \
      --to-full September --to-abbr Sep --year 2026 [--modified-date 2026-09-01]

Usage (year rollover — December 2026 -> January 2027):
  python scripts/update-seo-date.py --from-full December --from-abbr Dec \
      --to-full January --to-abbr Jan --year 2026 --to-year 2027 \
      --modified-date 2027-01-01 --offer-expiry "31 Jan 2027"
"""
import argparse
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "app" / "stores"


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--from-full", required=True, help='e.g. "August"')
    parser.add_argument("--from-abbr", required=True, help='e.g. "Aug"')
    parser.add_argument("--to-full", required=True, help='e.g. "September"')
    parser.add_argument("--to-abbr", required=True, help='e.g. "Sep"')
    parser.add_argument("--year", required=True, help='e.g. "2026" (use the same year unless it also changed)')
    parser.add_argument("--to-year", default=None, help="year to write (defaults to --year if omitted)")
    parser.add_argument("--modified-date", default=None, help='e.g. "2026-10-01"; rewrites JSON-LD dateModified in page.tsx files')
    parser.add_argument("--offer-expiry", default=None, help='e.g. "31 Jan 2027"; replaces ALL validTill values containing the from-month+year in offers.ts files')
    args = parser.parse_args()

    if args.modified_date and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", args.modified_date):
        parser.error("--modified-date must look like YYYY-MM-DD")
    modified_re = re.compile(r'("?dateModified"?\s*:\s*")\d{4}-\d{2}-\d{2}(")')

    from_year = args.year
    to_year = args.to_year or args.year

    replacements = [
        (f"{args.__dict__['from_full']} {from_year}", f"{args.__dict__['to_full']} {to_year}"),
        (f"{args.__dict__['from_abbr']} {from_year}", f"{args.__dict__['to_abbr']} {to_year}"),
    ]

    # Regex that matches any validTill string containing from-abbr + from-year
    # Handles "31 Dec 2026", "05 Dec 2026", "Dec 31, 2026", etc.
    offer_re = re.compile(
        r"(validTill\s*:\s*[\"'])[^\"']*"
        + re.escape(args.__dict__["from_abbr"])
        + r"[^\"']*"
        + re.escape(from_year)
        + r"[^\"']*(\"')?([\"'])"
    )

    targets = (
        list(ROOT.glob("**/page.tsx"))
        + list(ROOT.glob("**/_components/StoreCouponsContent.tsx"))
        + list(ROOT.glob("**/_components/offers.ts"))
    )

    changed = []
    for path in targets:
        text = path.read_text(encoding="utf-8")
        new_text = text

        # Month-text replacement (all three file types)
        for old, new in replacements:
            new_text = new_text.replace(old, new)

        # dateModified replacement (page.tsx only)
        if args.modified_date and path.name == "page.tsx":
            new_text = modified_re.sub(lambda m: f"{m.group(1)}{args.modified_date}{m.group(2)}", new_text)

        # validTill replacement (offers.ts only)
        if args.offer_expiry and path.name == "offers.ts":
            new_text = re.sub(
                r"(validTill\s*:\s*[\"'])[^\"']*"
                + re.escape(args.__dict__["from_abbr"])
                + r"[^\"']*"
                + re.escape(from_year)
                + r"[^\"']*([\"'])",
                lambda m: f"{m.group(1)}{args.offer_expiry}{m.group(2)}",
                new_text,
            )

        if new_text != text:
            path.write_text(new_text, encoding="utf-8")
            changed.append(str(path.relative_to(ROOT.parent.parent)))

    print(f"Changed {len(changed)} file(s):")
    for c in changed:
        print(f"  {c}")


if __name__ == "__main__":
    main()
