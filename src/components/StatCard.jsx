import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded'
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { fmtKpi, fmtPercent } from '../lib/format'

export default function StatCard({ label, value, format, delta, series }) {
  const theme = useTheme()
  const up = delta >= 0
  const DeltaIcon = up ? ArrowUpwardRoundedIcon : ArrowDownwardRoundedIcon
  const deltaColor = up ? theme.viz.positive : theme.palette.error.main
  const data = series.map((v, i) => ({ i, v }))

  return (
    <Paper className="p-4">
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>

      {/* Hero figure: proportional figures, no tabular-nums — this one isn't
          aligning against a column. */}
      <Typography component="p" className="mt-1 !text-3xl !font-semibold !leading-none">
        {fmtKpi(value, format)}
      </Typography>

      <Box className="mt-3 flex items-end justify-between gap-3">
        <Box className="flex items-center gap-1" sx={{ color: deltaColor }}>
          <DeltaIcon sx={{ fontSize: 15 }} />
          <Typography variant="body2" component="span" fontWeight={600}>
            {fmtPercent(delta)}
          </Typography>
          <Typography variant="caption" color="text.secondary" className="ml-1 whitespace-nowrap">
            vs. last month
          </Typography>
        </Box>

        {/* Decorative trend shape — the number above carries the value, so the
            sparkline has no axes, labels, or tooltip. */}
        <Box className="h-9 w-20 shrink-0" aria-hidden>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id={`spark-${label}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={deltaColor} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={deltaColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={deltaColor}
                strokeWidth={2}
                fill={`url(#spark-${label})`}
                isAnimationActive={false}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Box>
    </Paper>
  )
}
