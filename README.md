# Hengliyuan Sweetener Blend Cost Calculator (v2.0)

[![CI](https://github.com/briton2008/hengliyuan-sweetener-blend-cost-calculator/actions/workflows/ci.yml/badge.svg)](https://github.com/briton2008/hengliyuan-sweetener-blend-cost-calculator/actions/workflows/ci.yml) [![Pages](https://github.com/briton2008/hengliyuan-sweetener-blend-cost-calculator/actions/workflows/pages.yml/badge.svg)](https://github.com/briton2008/hengliyuan-sweetener-blend-cost-calculator/actions/workflows/pages.yml) [![Release](https://img.shields.io/github/v/release/briton2008/hengliyuan-sweetener-blend-cost-calculator)](https://github.com/briton2008/hengliyuan-sweetener-blend-cost-calculator/releases) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**[Official Live Tool](https://heng-li-yuan.com/tools/sweetener-blend-cost-calculator/) · [GitHub Pages Demo](https://briton2008.github.io/hengliyuan-sweetener-blend-cost-calculator/) · [All 7 Free Tools Hub](https://heng-li-yuan.com/tools/) · [中文说明](README.zh-CN.md)**

![Hengliyuan Sweetener Blend Cost Calculator Cover](assets/team-cover-en.png)

Estimate sweetener blend cost per kg, batch totals with process loss and 25 kg cartons, multi-currency USD/EUR/GBP comparison, A/B formula pin compare, and target sweetness solver — 100% client-side. Runs 100% in your browser with offline PWA support, EN/中文 language toggle, JSON/CSV local project persistence, cross-tool handoffs, and printable A4 company worksheets. No login or automatic formula submission.

## Live Previews (v2.0)

| Workspace Input & Presets | Calculated Output & Analytics |
| --- | --- |
| ![Workspace view](assets/screenshot-workspace.png) | ![Output view](assets/screenshot-output.png) |

## What's New in v2.0

- Editable ingredient matrix with dated 2026-10-24 CNY EXW references, Inulin & Resistant Dextrin carriers, and custom rows.
- Target-sweetness solver (high-potency + carrier balance), A/B formula comparison, tiered batch quotes (100/500/1000/5000 kg), and stacked cost breakdown.
- JSON/CSV save & reload, downstream handoff to Sugar Reduction Replacement & US Nutrition Label, plus A4 company PDF worksheet.
- **Unified Suite Bar & Standalone Shell**: Instant 7-tool workflow navigation, EN / 中文 toggle in the header, JSON/CSV project save & restore, mobile floating sticky summary bar, and offline PWA caching.

## Technical References

- [Guilin Hengliyuan Biotech Co., Ltd.](https://heng-li-yuan.com/en/)
- [All 7 Free Engineering Tools](https://heng-li-yuan.com/tools/)
- [Author ORCID](https://orcid.org/0009-0001-5898-1468) · [Zenodo Whitepaper DOI](https://doi.org/10.5281/zenodo.24450130) · [Figshare Model DOI](https://doi.org/10.6084/m9.figshare.35102362.v1)

## Hengliyuan 7-Tool Open-Source Suite

| Repository | Demo | Focus |
| --- | --- | --- |
| [Hengliyuan Sugar Replacement Calculator](https://github.com/briton2008/hengliyuan-sugar-replacement-calculator) | [Live App](https://briton2008.github.io/hengliyuan-sugar-replacement-calculator/) | Sucrose reduction & carrier balance |
| [Hengliyuan US Nutrition Label Calculator](https://github.com/briton2008/hengliyuan-us-nutrition-label-calculator) | [Live App](https://briton2008.github.io/hengliyuan-us-nutrition-label-calculator/) | 21 CFR 101.9 Nutrition Facts & claims |
| [Hengliyuan Sample Comparison](https://github.com/briton2008/hengliyuan-sample-comparison) | [Live App](https://briton2008.github.io/hengliyuan-sample-comparison/) | Blinded tasting & radar scoring |
| [Hengliyuan OEM Configurator](https://github.com/briton2008/hengliyuan-oem-configurator) | [Live App](https://briton2008.github.io/hengliyuan-oem-configurator/) | Private-label pack & MOQ planner |
| [Hengliyuan Carton Packing Planner](https://github.com/briton2008/hengliyuan-carton-packing-planner) | [Live App](https://briton2008.github.io/hengliyuan-carton-packing-planner/) | Measured packs to 3D carton plan |
| [Hengliyuan Container Loading Calculator](https://github.com/briton2008/hengliyuan-container-loading-calculator) | [Live App](https://briton2008.github.io/hengliyuan-container-loading-calculator/) | 3D container & pallet load planner |

## Run Locally

Requires Node.js 22.12+ and npm:

```sh
npm ci --ignore-scripts
npm test
npm run check:release
npm run dev
```

Build and run full browser verification against a simulated GitHub Pages subdirectory:

```sh
npm run build
npx playwright install chromium
npm run test:browser
```

## Data Privacy & Limits

Indicative EXW references dated 2026-10-24, not a binding quotation or approved recipe. Freight, duties, retail filling/packaging, and taxes are excluded.

All worksheet inputs remain in memory inside the current browser tab (cross-tool handoffs use tab-local `sessionStorage` only; zero server database, analytics, or silent uploads). Export JSON, CSV, or A4 PDF before closing.

## License & Trademarks

Code is licensed under [MIT](LICENSE); third-party notices are retained in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Company branding and PDF headers remain reserved under [TRADEMARKS.md](TRADEMARKS.md). See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY](.github/SECURITY.md).
