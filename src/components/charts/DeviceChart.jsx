import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

/*
 * Part-of-whole across three categories. A single stacked bar beats a donut
 * here: the segments share one baseline, so they are compared by length rather
 * than by angle, and the labels sit beside the marks instead of in a legend
 * the reader has to cross-reference.
 *
 * Hand-built rather than Recharts — three divs in a flex row is the whole
 * geometry, and it gets real text labels for free.
 */
export default function DeviceChart({ data }) {
  const theme = useTheme()
  const rows = [
    { key: 'mobile', label: 'Mobile', value: data.mobile },
    { key: 'desktop', label: 'Desktop', value: data.desktop },
    { key: 'tablet', label: 'Tablet', value: data.tablet },
  ].map((r, i) => ({ ...r, color: theme.viz.series[i] }))

  const total = rows.reduce((sum, r) => sum + r.value, 0)

  return (
    <Box className="flex h-full flex-col justify-center gap-5">
      {/* 2px surface-colored gaps between segments keep adjacent fills from
          reading as one block for a colorblind viewer. */}
      <Box className="flex h-10 w-full gap-0.5 overflow-hidden rounded">
        {rows.map((r) => (
          <Box
            key={r.key}
            className="group relative grid place-items-center first:rounded-l last:rounded-r"
            style={{ flexGrow: r.value, backgroundColor: r.color }}
            title={`${r.label}: ${r.value}%`}
          >
            {/* Inline label only where the segment is wide enough to hold it;
                the row list below is the complete read either way. */}
            {r.value >= 18 && (
              <Typography
                variant="caption"
                fontWeight={700}
                sx={{ color: '#fff', fontVariantNumeric: 'tabular-nums' }}
              >
                {r.value}%
              </Typography>
            )}
          </Box>
        ))}
      </Box>

      <Box className="flex flex-col gap-2">
        {rows.map((r) => (
          <Box key={r.key} className="flex items-center gap-2.5">
            <Box
              className="size-2.5 shrink-0 rounded-sm"
              style={{ backgroundColor: r.color }}
              aria-hidden
            />
            <Typography variant="body2" color="text.secondary" className="flex-1">
              {r.label}
            </Typography>
            <Typography
              variant="body2"
              fontWeight={600}
              sx={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {((r.value / total) * 100).toFixed(0)}%
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
