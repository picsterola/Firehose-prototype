# The Firehose — static prototype (GitHub Pages)

**For when the city is on fire.**

This repository is the **public static prototype and strategy surface** for The Firehose,
a weekly civic dispatch that tracks Seattle City Council legislation from committee to
final vote and pairs each item with three one-click actions: email Council, post the
receipts, pitch an op-ed.

It is a public-education project of **SeaFor**, a Washington 501(c)(4) social welfare
organization. It is independent of any campaign committee.

## Important: this is NOT the real app

- This repo is the **static prototype only**. It is a single-page marketing/strategy surface
  served by GitHub Pages.
- The **production product** (public reader app, internal newsroom tool, and the agent
  ingestion pipeline) lives in **[picsterola/firehose](https://github.com/picsterola/firehose)**.
- The sample dispatch uses **real Seattle City Council public-record data** (Council Bill
  CB 121195 / Ordinance 127436) purely as illustrative sample content. It is sourced from
  public records, **not live ingestion**, and does not imply production readiness. Every
  claim links to its public source (Legistar, the Council blog, and SeattleChannel).

## What this repo intentionally does NOT include

By design, to respect the c4 / PAC firewall and reader-privacy commitments:

- No backend or server code.
- No reader accounts, comments, login, or saved items.
- No third-party trackers (no Google Analytics, no Meta Pixel, no session replay, no ad tags).
- No newsletter-vendor integration and no email collection on this page.
- Nothing related to PAC / independent-expenditure activity or the reserved
  `action.seafor.org` namespace.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The single-page prototype (landing, sample dispatch, methods, privacy, footer). |
| `styles.css` | Styling. Civic-dispatch / newsroom-command-center aesthetic. System fonts only (no external font calls). |
| `script.js` | Optional progressive enhancement (smooth scroll, scroll reveal). No external dependencies, no network calls. |
| `og-image.svg` | Open Graph / social preview image. |
| `.nojekyll` | Tells GitHub Pages to serve files as-is, skipping Jekyll processing. |

## Local preview

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## GitHub Pages

Static files only, suitable for GitHub Pages. Because this repo is named
`picsterola/Firehose-prototype`, Pages publishes from the default branch root at
**https://picsterola.github.io/Firehose-prototype/**. Confirm the source under
**Settings → Pages** (Branch: `main`, folder: `/root`).
