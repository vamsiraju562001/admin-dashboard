import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import ErrorRoundedIcon from '@mui/icons-material/ErrorRounded'
import WarningRoundedIcon from '@mui/icons-material/WarningRounded'
import UndoRoundedIcon from '@mui/icons-material/UndoRounded'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import RevenueChart from '../components/charts/RevenueChart'
import ChannelChart from '../components/charts/ChannelChart'
import DeviceChart from '../components/charts/DeviceChart'
import { STATUS } from '../theme/palette'
import { activity, deviceSplit, kpis, ordersByChannel, revenueByMonth } from '../data/mock'
import { fmtCurrency, fmtNumber } from '../lib/format'

const ACTIVITY_ICON = {
  good: CheckCircleRoundedIcon,
  warning: WarningRoundedIcon,
  serious: UndoRoundedIcon,
  critical: ErrorRoundedIcon,
}

export default function Dashboard() {
  const split = deviceSplit[0]

  return (
    <Box className="flex flex-col gap-4 md:gap-6">
      {/* Layout is Tailwind's job throughout; MUI owns the components inside. */}
      <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <StatCard key={k.id} {...k} />
        ))}
      </Box>

      <Box className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Box className="lg:col-span-2">
          <ChartCard
            title="Revenue"
            subtitle="Monthly, current year against prior year"
            height={300}
            table={{
              columns: [
                { key: 'month', label: 'Month' },
                { key: 'current', label: '2026', align: 'right' },
                { key: 'previous', label: '2025', align: 'right' },
              ],
              rows: revenueByMonth.map((r) => ({
                month: r.month,
                current: fmtCurrency(r.current),
                previous: fmtCurrency(r.previous),
              })),
            }}
          >
            <RevenueChart data={revenueByMonth} />
          </ChartCard>
        </Box>

        <ChartCard
          title="Sessions by device"
          subtitle="Share of the last 30 days"
          height={300}
          table={{
            columns: [
              { key: 'device', label: 'Device' },
              { key: 'share', label: 'Share', align: 'right' },
            ],
            rows: [
              { device: 'Mobile', share: `${split.mobile}%` },
              { device: 'Desktop', share: `${split.desktop}%` },
              { device: 'Tablet', share: `${split.tablet}%` },
            ],
          }}
        >
          <DeviceChart data={split} />
        </ChartCard>
      </Box>

      <Box className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Box className="lg:col-span-2">
          <ChartCard
            title="Orders by channel"
            subtitle="Last 30 days"
            height={260}
            table={{
              columns: [
                { key: 'channel', label: 'Channel' },
                { key: 'orders', label: 'Orders', align: 'right' },
              ],
              rows: [...ordersByChannel]
                .sort((a, b) => b.orders - a.orders)
                .map((r) => ({ channel: r.channel, orders: fmtNumber(r.orders) })),
            }}
          >
            <ChannelChart data={ordersByChannel} />
          </ChartCard>
        </Box>

        <Paper className="p-4">
          <Typography variant="h2" component="h2">
            Recent activity
          </Typography>
          <Box className="mt-3 flex flex-col">
            {activity.map((a, i) => {
              const Icon = ACTIVITY_ICON[a.kind]
              return (
                <Box key={a.id}>
                  {i > 0 && <Divider />}
                  <Box className="flex items-start gap-3 py-2.5">
                    <Icon sx={{ fontSize: 18, color: STATUS[a.kind], mt: '2px' }} />
                    <Box className="min-w-0 flex-1">
                      <Typography variant="body2">
                        <Typography component="span" variant="body2" fontWeight={600}>
                          {a.who}
                        </Typography>{' '}
                        {a.what}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {a.when}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              )
            })}
          </Box>
        </Paper>
      </Box>
    </Box>
  )
}
