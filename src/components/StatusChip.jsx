import Chip from '@mui/material/Chip'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded'
import UndoRoundedIcon from '@mui/icons-material/UndoRounded'
import ErrorRoundedIcon from '@mui/icons-material/ErrorRounded'
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded'
import { STATUS } from '../theme/palette'

// Every status carries an icon *and* a text label. Two of the four status
// colors sit below 3:1 on the light surface by design, so color alone is never
// load-bearing here.
const SPEC = {
  paid: { label: 'Paid', color: STATUS.good, Icon: CheckCircleRoundedIcon },
  pending: { label: 'Pending', color: STATUS.warning, Icon: ScheduleRoundedIcon },
  refunded: { label: 'Refunded', color: STATUS.serious, Icon: UndoRoundedIcon },
  failed: { label: 'Failed', color: STATUS.critical, Icon: ErrorRoundedIcon },
  active: { label: 'Active', color: STATUS.good, Icon: CheckCircleRoundedIcon },
  'at-risk': { label: 'At risk', color: STATUS.warning, Icon: TrendingDownRoundedIcon },
  churned: { label: 'Churned', color: STATUS.critical, Icon: ErrorRoundedIcon },
}

export default function StatusChip({ status }) {
  const spec = SPEC[status]
  if (!spec) return status

  const { label, color, Icon } = spec
  return (
    <Chip
      size="small"
      variant="outlined"
      icon={<Icon sx={{ color: `${color} !important`, fontSize: 15 }} />}
      label={label}
      sx={{
        borderColor: color,
        color: 'text.primary',
        fontWeight: 500,
        bgcolor: 'transparent',
      }}
    />
  )
}
