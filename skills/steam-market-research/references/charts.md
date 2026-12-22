# Collect and verify Steam charts

Use Bun 1.3.14+ from the skill directory. Public chart endpoints can change. First cross-check one month and week against Valve's [monthly releases](https://store.steampowered.com/charts/topnewreleases/september_2025) and [weekly global rankings](https://store.steampowered.com/charts/topsellers/global/2025-09-02), adjusting the links for the chosen dates. Use fresh output directories outside the repository.

## Collect

```bash
work=$(mktemp -d)
bun scripts/charts.ts 2025-09 2025-09 250 "$work/sample"
```

[The collector](../scripts/charts.ts) accepts inclusive start and end months and a release depth of 50, 100, 150, 200 or 250. Start with 50 for the public release tiers. For sparse niches use a deeper, consistent cutoff. Source requests beyond the public 50 support **reconstructed** bands. Identify them accordingly.

- Each release query returns unordered tiers. The collector combines cumulative app ID sets from successive depths. Every smaller set must fit in the next one, including cutoffs with equal counts. Consecutive set differences bound the ranks. For example, membership in the first 120 but outside the first 100 supports 101–120. Order within that range is unknown. Steam can include DLC in the combined results. Screen after computing bands.
- The weekly chart covers the first 100 global positions for each Tuesday starting in the requested months. A week belongs to its starting month in full. US English sets the store metadata context. There is no top-level country filter. The helper checks returned dates, unique IDs and contiguous ranks, following the server cursor if needed.
- Inspect `events.json` for the launch dates, week starts, bands and source links. `apps.json` contains current app details, creator names, player categories, tag IDs and earliest reported Steam dates. Missing metadata stays in the sample. `sources.json` preserves the requests and responses for offline replay.
- Short charts, inconsistent tiers, missing pages and date mismatches require investigation. Check the API response and public chart. If blocked or coverage is incomplete, use verified public tiers or a smaller consistent window and disclose the gap. Do not reinterpret an unavailable month as zero matches. For large studies collect manageable intervals and compare identical dates and depths across views.

## Screen and publish the evidence

Prepare `$work/screen.json` keyed by the app IDs in your snapshot. This example illustrates the format for one title. Replace it with your [evidence-based screen](analysis.md).

```json
{
  "title": "Mech games on Steam",
  "criteria": "Core requires piloting an individual mech. Squad command is adjacent.",
  "games": {
    "2743460": {
      "scope": "core",
      "note": "Granvir centers on piloting and rebuilding a mech. See the linked Steam listing."
    }
  }
}
```

Use `core`, `adjacent` or `exclude` and a reason for each decision. Omitted IDs stay `unreviewed`. For a first look use an empty `games` object. Cite ownership evidence, classification exceptions and any verified `firstSteam` date override in the note. Date overrides use YYYY-MM-DD. For ownership or mode changes over time, split the sample or adjudicate individual events separately.

```bash
bun scripts/report.ts "$work/sample" "$work/screen.json" "$work/results"
```

[The reporter](../scripts/report.ts) revalidates the snapshot offline. Its [interactive report](../scripts/report.html) compares the number of matching chart entries to all chart entries by month. The CSV includes all rows, including exclusions, with both endpoints of each rank band and the relevant source links. Both outputs distinguish a game's first known Steam month from later months. Check missing dates, apparent preorders and earlier launch events. Where the store date postdates a charted launch month the helper flags every appearance until the date is reconciled.

Use the report to accompany the findings. Exercise the month, scope, chart and age filters including an empty selection. Check counts and IDs against the snapshot. Keep unresolved cases visible. For requested XLSX files, use an available workbook library to add methodology, eligibility, source rows and sensitivity summaries. Write untrusted text as literal strings. Reopen the workbook, compare IDs and totals with the source and check links. Deliver the requested files with their actual extensions.
