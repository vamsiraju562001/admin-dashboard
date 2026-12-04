import { useTheme } from '@mui/material/styles'
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ChartTooltip from './ChartTooltip'
import { fmtNumber } from '../../lib/format'

/*
 * Magnitude across named categories -> bars, horizontal because the labels are
 * long phrases. One series, so one color: tinting bars by rank would make the
 * hue restate the length and would repaint every bar when the sort changes.
 * No legend either — the title already names the measure.
 */
export default function ChannelChart({ data }) {
  const theme = useTheme()
  const sorted = [...data].sort((a, b) => b.orders - a.orders)

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={sorted}
        layout="vertical"
        barCategoryGap={10}
        margin={{ top: 4, right: 44, bottom: 0, left: 0 }}
      >
        <CartesianGrid stroke={theme.viz.grid} horizontal={false} />
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="channel"
          width={112}
          tickLine={false}
          axisLine={{ stroke: theme.viz.axis }}
          tick={{ fill: theme.viz.inkSecondary, fontSize: 12 }}
        />
        <Tooltip
          cursor={{ fill: theme.viz.grid, fillOpacity: 0.45 }}
          content={<ChartTooltip formatter={fmtNumber} />}
        />
        <Bar
          dataKey="orders"
          name="Orders"
          fill={theme.viz.series[0]}
          radius={[0, 4, 4, 0]}
          maxBarSize={22}
        >
          {/* Five bars is few enough to label every one; past ~8 label only
              the extremes and let the tooltip carry the rest. */}
          <LabelList
            dataKey="orders"
            position="right"
            offset={8}
            formatter={fmtNumber}
            style={{ fill: theme.viz.inkSecondary, fontSize: 12, fontWeight: 500 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
