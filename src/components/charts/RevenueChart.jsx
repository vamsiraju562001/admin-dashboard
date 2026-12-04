import { useTheme } from '@mui/material/styles'
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ChartTooltip from './ChartTooltip'
import { fmtCompact, fmtCurrency } from '../../lib/format'

/*
 * Change over time -> line/area. Two series, both in dollars, so they share
 * ONE y-axis. (A second axis would let any pair of lines cross wherever the
 * scales happen to put them — a dual-axis chart can be made to say anything.)
 */
export default function RevenueChart({ data }) {
  const theme = useTheme()
  const [current, previous] = theme.viz.series

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={current} stopOpacity={0.22} />
            <stop offset="100%" stopColor={current} stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* Recessive chrome: hairline horizontals only, no vertical rules. */}
        <CartesianGrid stroke={theme.viz.grid} strokeWidth={1} vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={{ stroke: theme.viz.axis }}
          tick={{ fill: theme.viz.muted, fontSize: 12 }}
          dy={4}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={52}
          tick={{ fill: theme.viz.muted, fontSize: 12 }}
          tickFormatter={(v) => `$${fmtCompact(v)}`}
        />
        <Tooltip
          cursor={{ stroke: theme.viz.axis, strokeWidth: 1 }}
          content={<ChartTooltip formatter={fmtCurrency} />}
        />
        <Legend
          verticalAlign="top"
          align="right"
          height={28}
          iconType="plainline"
          iconSize={14}
          wrapperStyle={{ fontSize: 12, color: theme.viz.inkSecondary }}
        />

        <Area
          type="monotone"
          dataKey="current"
          name="2026"
          stroke={current}
          strokeWidth={2}
          fill="url(#revenue-fill)"
          activeDot={{ r: 4, strokeWidth: 2, stroke: theme.viz.surface }}
        />
        {/* Prior year is reference, not a headline — dashed and unfilled so it
            reads as a baseline behind the current line. */}
        <Line
          type="monotone"
          dataKey="previous"
          name="2025"
          stroke={previous}
          strokeWidth={2}
          strokeDasharray="5 4"
          dot={false}
          activeDot={{ r: 4, strokeWidth: 2, stroke: theme.viz.surface }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
