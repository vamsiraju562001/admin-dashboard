/*
 * Chart palette. Both columns are deliberately *selected* for their surface —
 * the dark set is the same hues re-stepped for #1a1a19, not an automatic flip.
 *
 * Validated with the dataviz palette checker (all-pairs mode, 3 categorical
 * slots): lightness band, chroma floor, CVD separation (worst deutan dE 9.2
 * light / 9.4 dark), normal-vision floor (24.0 light / 20.9 dark), contrast.
 * Light-mode aqua sits at 2.74:1 against the surface, below the 3:1 bar — so
 * every chart that uses it also ships direct labels or a table view.
 *
 * Slots are assigned in fixed order and never cycled. A 4th series folds into
 * "Other" rather than inventing a hue.
 */

const LIGHT = {
  series: ['#2a78d6', '#eb6834', '#1baf7a'],
  // Single-hue blue ramp, light -> dark, for ordinal/magnitude encoding.
  // Starts at step 250 so the lightest mark still clears 2:1 on the surface.
  ordinal: ['#86b6ef', '#5598e7', '#2a78d6', '#1c5cab', '#104281'],
  surface: '#fcfcfb',
  plane: '#f9f9f7',
  ink: '#0b0b0b',
  inkSecondary: '#52514e',
  muted: '#898781',
  grid: '#e1e0d9',
  axis: '#c3c2b7',
  positive: '#006300',
}

const DARK = {
  series: ['#3987e5', '#d95926', '#199e70'],
  ordinal: ['#184f95', '#1c5cab', '#2a78d6', '#3987e5', '#86b6ef'],
  surface: '#1a1a19',
  plane: '#0d0d0d',
  ink: '#ffffff',
  inkSecondary: '#c3c2b7',
  muted: '#898781',
  grid: '#2c2c2a',
  axis: '#383835',
  positive: '#0ca30c',
}

// Reserved state colors. Never reused as a series hue, and always paired with
// a text label so meaning never rides on color alone.
export const STATUS = {
  good: '#0ca30c',
  warning: '#fab219',
  serious: '#ec835a',
  critical: '#d03b3b',
}

export const viz = (mode) => (mode === 'dark' ? DARK : LIGHT)
