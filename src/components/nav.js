import SpaceDashboardRoundedIcon from '@mui/icons-material/SpaceDashboardRounded'
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded'
import GroupRoundedIcon from '@mui/icons-material/GroupRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'

// Single source for the nav: Sidebar renders it, AppLayout derives the page
// title from it.
export const NAV = [
  { to: '/', label: 'Dashboard', Icon: SpaceDashboardRoundedIcon },
  { to: '/orders', label: 'Orders', Icon: ReceiptLongRoundedIcon },
  { to: '/customers', label: 'Customers', Icon: GroupRoundedIcon },
  { to: '/settings', label: 'Settings', Icon: SettingsRoundedIcon },
]
