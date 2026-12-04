import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

/*
 * Shared Recharts tooltip. Values and labels wear text tokens; the small
 * swatch beside each row is the only thing carrying series identity, so the
 * numbers stay legible regardless of the series hue.
 */
export default function ChartTooltip({ active, payload, label, formatter, total }) {
  if (!active || !payload?.length) return null

  return (
    <Paper
      elevation={6}
      className="min-w-36 px-3 py-2"
      sx={{ border: 1, borderColor: 'divider', pointerEvents: 'none' }}
    >
      {label != null && (
        <Typography variant="caption" color="text.secondary" className="block">
          {label}
        </Typography>
      )}

      {payload.map((p) => (
        <Box key={p.dataKey ?? p.name} className="mt-1 flex items-center gap-2">
          <Box
            className="size-2 shrink-0 rounded-full"
            sx={{ bgcolor: p.color ?? p.fill }}
            aria-hidden
          />
          <Typography variant="body2" color="text.secondary" className="flex-1">
            {p.name}
          </Typography>
          <Typography variant="body2" fontWeight={600} sx={{ fontVariantNumeric: 'tabular-nums' }}>
            {formatter ? formatter(p.value) : p.value}
          </Typography>
        </Box>
      ))}

      {total != null && payload.length > 1 && (
        <Box className="mt-1.5 flex items-center justify-between gap-2 border-t pt-1.5 border-hairline">
          <Typography variant="caption" color="text.secondary">
            Total
          </Typography>
          <Typography variant="caption" fontWeight={600}>
            {formatter ? formatter(total) : total}
          </Typography>
        </Box>
      )}
    </Paper>
  )
}
