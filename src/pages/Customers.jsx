import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import DataTable from '../components/DataTable'
import StatusChip from '../components/StatusChip'
import { customers } from '../data/mock'
import { fmtDate, fmtMoney, fmtNumber } from '../lib/format'

const PLANS = ['Starter', 'Business', 'Enterprise']
const STATUSES = ['active', 'at-risk', 'churned']

const initials = (name) =>
  name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

const columns = [
  {
    key: 'name',
    label: 'Customer',
    render: (r) => (
      <Box className="flex items-center gap-2.5">
        <Avatar sx={{ width: 30, height: 30, fontSize: 12, bgcolor: 'action.selected', color: 'text.secondary' }}>
          {initials(r.name)}
        </Avatar>
        <Box>
          <Typography variant="body2" fontWeight={500}>
            {r.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {r.email}
          </Typography>
        </Box>
      </Box>
    ),
  },
  { key: 'plan', label: 'Plan' },
  { key: 'orders', label: 'Orders', align: 'right', render: (r) => fmtNumber(r.orders) },
  { key: 'spend', label: 'Lifetime spend', align: 'right', render: (r) => fmtMoney(r.spend) },
  { key: 'status', label: 'Status', render: (r) => <StatusChip status={r.status} /> },
  { key: 'joined', label: 'Joined', render: (r) => fmtDate(r.joined), sortValue: (r) => r.joined },
]

export default function Customers() {
  return (
    <DataTable
      columns={columns}
      rows={customers}
      searchKeys={['name', 'email', 'id', 'plan']}
      filters={[
        { key: 'plan', label: 'Plan', options: PLANS },
        { key: 'status', label: 'Status', options: STATUSES },
      ]}
      initialSort={{ key: 'spend', dir: 'desc' }}
    />
  )
}
