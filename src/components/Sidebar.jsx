import { NavLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import ListSubheader from '@mui/material/ListSubheader'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded'
import { NAV } from './nav'

export default function Sidebar({ onNavigate }) {
  return (
    <Box className="flex h-full flex-col">
      <Box
        className="flex items-center gap-2.5 px-4"
        sx={{ height: 64, borderBottom: 1, borderColor: 'divider' }}
      >
        <Box
          className="grid size-8 place-items-center rounded-lg"
          sx={{ bgcolor: 'primary.main', color: '#fff' }}
        >
          <InsightsRoundedIcon fontSize="small" />
        </Box>
        <Typography variant="h3" component="span">
          Northwind
        </Typography>
      </Box>

      <List
        className="flex-1 px-2 py-2"
        subheader={
          <ListSubheader
            disableSticky
            sx={{ bgcolor: 'transparent', lineHeight: 2.2, fontSize: 11, letterSpacing: '0.06em' }}
          >
            WORKSPACE
          </ListSubheader>
        }
      >
        {NAV.map(({ to, label, Icon }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            end={to === '/'}
            onClick={onNavigate}
            className="!mb-0.5 !rounded-lg"
            sx={{
              '&.active': {
                bgcolor: 'action.selected',
                '& .MuiListItemIcon-root': { color: 'primary.main' },
                '& .MuiListItemText-primary': { fontWeight: 600 },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: 'text.secondary' }}>
              <Icon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary={label} slotProps={{ primary: { fontSize: 14 } }} />
          </ListItemButton>
        ))}
      </List>

      <Box
        className="flex items-center gap-3 px-4 py-3"
        sx={{ borderTop: 1, borderColor: 'divider' }}
      >
        <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: 'secondary.main' }}>VR</Avatar>
        <Box className="min-w-0">
          <Typography variant="body2" className="truncate" fontWeight={500}>
            Vamsi Raju
          </Typography>
          <Typography variant="caption" color="text.secondary" className="truncate block">
            Owner
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}
