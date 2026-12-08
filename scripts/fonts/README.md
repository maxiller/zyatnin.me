# Fonts for cover images

These files are used only by `scripts/make-covers.js` — they are not served by
the site and never reach `_site`. They are vendored so a cover renders the same
way on any machine, offline and regardless of the system font set.

| File | Family | Weight | Source |
| --- | --- | --- | --- |
| `Inter-Regular.ttf` | Inter | 400 | Google Fonts (Inter v20) |
| `Inter-Bold.ttf` | Inter | 700 | Google Fonts (Inter v20) |
| `Inter-ExtraBold.ttf` | Inter | 800 | Google Fonts (Inter v20) |
| `NotoSansHebrew-Regular.ttf` | Noto Sans Hebrew | 400 | Google Fonts |
| `NotoSansHebrew-Bold.ttf` | Noto Sans Hebrew | 700 | Google Fonts |

Both families are licensed under the SIL Open Font License 1.1, which allows
bundling and redistribution provided the license travels with the fonts. It does
here: the license text sits next to the files it covers, one file per family.

| License file | Covers | Copyright line (read from the TTF `name` table) | Copied from |
| --- | --- | --- | --- |
| `OFL-Inter.txt` | `Inter-*.ttf` | `Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)` | <https://github.com/rsms/inter/blob/master/LICENSE.txt> |
| `OFL-NotoSansHebrew.txt` | `NotoSansHebrew-*.ttf` | `Copyright 2024 The Noto Project Authors (https://github.com/notofonts/hebrew)` | <https://github.com/notofonts/hebrew/blob/main/OFL.txt> |

The Noto line differs from the copyright header of `OFL-NotoSansHebrew.txt`
only in the year (2022 in the upstream file, 2024 in the built binary); the
holder is the same. No family ships a modified license text.

These files are documentation, not assets: they live outside `src/`, so the
Eleventy build never copies them to `_site`.

Inter covers Latin and Cyrillic; Hebrew titles fall back to Noto Sans Hebrew
(`scripts/make-covers.js` picks the family by language).
