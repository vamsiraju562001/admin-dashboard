# Northwind Admin

Admin dashboard front end — JavaScript, React 19, MUI v9, Tailwind CSS v4, Vite.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## What's in it

| Route | Page |
|---|---|
| `/` | KPI tiles with sparklines, revenue chart, device split, orders-by-channel, activity feed |
| `/orders` | Orders table — search, status + channel filters, sort, pagination |
| `/customers` | Customers table — same controls over plan + status |
| `/settings` | Workspace / appearance / alerts forms with a save confirmation |

Data lives in [src/data/mock.js](src/data/mock.js). The pages only read the exported
shapes, so swapping in real fetches touches that one file.

## How MUI and Tailwind coexist

This is the part that usually breaks. Two deliberate choices in
[src/index.css](src/index.css) and [src/main.jsx](src/main.jsx):

1. **Tailwind's Preflight is not imported.** Only `theme.css` and `utilities.css`
   are. MUI's `<CssBaseline>` owns the reset — loading both means Preflight's
   `button { background: transparent }` strips MUI components bare.
2. **MUI's styles are put in a cascade layer.**
   `<StyledEngineProvider enableCssLayer>` wraps emotion's output in
   `@layer mui`, and `@layer theme, mui, components, utilities;` ranks utilities
   last. Without this, MUI's unlayered emotion styles outrank every Tailwind
   class and you end up reaching for `!important` everywhere.

The working split: **Tailwind for layout** (grid, flex, spacing, sizing),
**MUI `sx` / theme for color and component internals**. Design tokens are
declared once as CSS custom properties keyed off `[data-theme]`, then exposed to
Tailwind via `@theme inline` — so `bg-surface` and `sx={{ bgcolor: 'background.paper' }}`
resolve to the same value and flip together on the dark-mode toggle.

## Theming

- [src/theme/palette.js](src/theme/palette.js) — chart palette and reserved status colors.
- [src/theme/index.js](src/theme/index.js) — MUI theme factory; chart tokens ride on
  `theme.viz` so Recharts and MUI read one source of truth.
- [src/theme/ColorModeProvider.jsx](src/theme/ColorModeProvider.jsx) — mode state,
  `localStorage` persistence, `[data-theme]` stamping. [index.html](index.html)
  re-stamps before first paint to avoid a flash of the wrong surface.

Dark mode is a *selected* palette, not an inversion: the same hues re-stepped for
the dark surface, validated as a set against it.

## Charts

Recharts, with the design decisions written down next to the code:

- **One y-axis, always.** The revenue chart plots two dollar series on a shared
  scale rather than a second axis.
- **Color by entity, never by rank.** Orders-by-channel is one series in one
  color with direct value labels; tinting bars by magnitude would make hue
  restate length and repaint everything on re-sort.
- **Every card has a Chart/Table toggle** ([ChartCard.jsx](src/components/ChartCard.jsx)).
  That's the non-visual path to the numbers, and the required relief for the one
  palette slot that sits below 3:1 contrast on the light surface.
- **Status is never color alone** — [StatusChip.jsx](src/components/StatusChip.jsx)
  always pairs an icon with a text label.

The categorical palette was checked with a CVD/contrast validator (all-pairs:
worst deuteranopia ΔE 9.2 light / 9.4 dark, normal-vision ΔE 24.0 / 20.9).
Three slots is the cap — a fourth series folds into "Other" rather than
inventing a hue.

## Structure

```
src/
  components/      AppLayout, Sidebar, DataTable, StatCard, ChartCard, StatusChip
  components/charts/  RevenueChart, ChannelChart, DeviceChart, ChartTooltip
  pages/           Dashboard, Orders, Customers, Settings, NotFound
  theme/           palette, theme factory, color-mode provider + context
  lib/format.js    Intl-based currency / number / date formatters
  data/mock.js     fixtures
```

[DataTable.jsx](src/components/DataTable.jsx) is generic — pass `columns`,
`rows`, `searchKeys`, and `filters`; both table pages are thin column
definitions over it.
