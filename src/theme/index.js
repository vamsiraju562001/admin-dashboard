import { createTheme } from '@mui/material/styles'
import { STATUS, viz } from './palette'

export function buildTheme(mode) {
  const v = viz(mode)

  return createTheme({
    palette: {
      mode,
      primary: { main: v.series[0] },
      secondary: { main: v.series[1] },
      success: { main: v.positive },
      warning: { main: STATUS.warning },
      error: { main: STATUS.critical },
      background: {
        default: v.plane,
        paper: v.surface,
      },
      text: {
        primary: v.ink,
        secondary: v.inkSecondary,
      },
      divider: v.grid,
    },
    typography: {
      fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
      h1: { fontSize: '1.5rem', fontWeight: 600 },
      h2: { fontSize: '1.125rem', fontWeight: 600 },
      h3: { fontSize: '0.9375rem', fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 500 },
    },
    shape: { borderRadius: 10 },
    components: {
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundImage: 'none',
            border: `1px solid ${theme.palette.divider}`,
          }),
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: { fontVariantNumeric: 'tabular-nums' },
          head: ({ theme }) => ({
            fontWeight: 600,
            color: theme.palette.text.secondary,
            whiteSpace: 'nowrap',
          }),
        },
      },
      MuiTooltip: {
        defaultProps: { arrow: true },
      },
    },
    // Chart tokens ride along on the theme so Recharts and MUI read the same
    // source of truth and both follow the mode switch.
    viz: v,
  })
}
