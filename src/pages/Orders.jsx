import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import DataTable from '../components/DataTable'
import StatusChip from '../components/StatusChip'
import { orders } from '../data/mock'
import { fmtDate, fmtMoney } from '../lib/format'

const CHANNELS = [...new Set(orders.map((o) => o.channel))].sort()
const STATUSES = ['paid', 'pending', 'refunded', 'failed']

const columns = [
  { key: 'id', label: 'Order' },
  {
    key: 'customer',
    label: 'Customer',
    render: (r) => (
      <Box>
        <Typography variant="body2" fontWeight={500}>
          {r.customer}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {r.email}
        </Typography>
      </Box>
    ),
  },
  { key: 'channel', label: 'Channel' },
  {
    key: 'date',
    label: 'Date',
    render: (r) => fmtDate(r.date),
    // Sort on the ISO string, not the rendered "Nov 28, 2026" label.
    sortValue: (r) => r.date,
  },
  { key: 'status', label: 'Status', render: (r) => <StatusChip status={r.status} /> },
  { key: 'total', label: 'Total', align: 'right', render: (r) => fmtMoney(r.total) },
]

export default function Orders() {
  return (
    <DataTable
      columns={columns}
      rows={orders}
      searchKeys={['id', 'customer', 'email', 'channel']}
      filters={[
        { key: 'status', label: 'Status', options: STATUSES },
        { key: 'channel', label: 'Channel', options: CHANNELS },
      ]}
      initialSort={{ key: 'date', dir: 'desc' }}
    />
  )
}
