import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import Toolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import Badge from '@mui/material/Badge'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded'
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded'
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded'
import Sidebar from './Sidebar'
import { NAV } from './nav'
import { useColorMode } from '../theme/colorModeContext'

const SIDEBAR_WIDTH = 248

export default function AppLayout() {
  const [open, setOpen] = useState(false)
  const { mode, toggleMode } = useColorMode()
  const { pathname } = useLocation()

  const title = NAV.find((n) => n.to === pathname)?.label ?? 'Dashboard'

  return (
    <Box className="flex min-h-screen" sx={{ bgcolor: 'background.default' }}>
      {/* Permanent rail from md up; swipe-away drawer below that. */}
      <Box
        component="nav"
        className="shrink-0"
        sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: 0 }}
      >
        <Drawer
          variant="temporary"
          open={open}
          onClose={() => setOpen(false)}
          slotProps={{ root: { keepMounted: true } }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, boxSizing: 'border-box' },
          }}
        >
          <Sidebar onNavigate={() => setOpen(false)} />
        </Drawer>

        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              width: SIDEBAR_WIDTH,
              boxSizing: 'border-box',
              borderRight: 1,
              borderColor: 'divider',
            },
          }}
        >
          <Sidebar />
        </Drawer>
      </Box>

      <Box className="flex min-w-0 flex-1 flex-col">
        <AppBar
          position="sticky"
          color="transparent"
          sx={{
            backdropFilter: 'blur(8px)',
            bgcolor: 'background.paper',
            borderBottom: 1,
            borderColor: 'divider',
            boxShadow: 'none',
          }}
        >
          <Toolbar className="gap-2" sx={{ minHeight: 64 }}>
            <IconButton
              edge="start"
              onClick={() => setOpen(true)}
              sx={{ display: { md: 'none' } }}
              aria-label="Open navigation"
            >
              <MenuRoundedIcon />
            </IconButton>

            <Typography variant="h1" component="h1" className="truncate">
              {title}
            </Typography>

            <Box className="flex-1" />

            <TextField
              size="small"
              placeholder="Search…"
              className="hidden sm:block w-56"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRoundedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Tooltip title="3 unread alerts">
              <IconButton aria-label="Notifications">
                <Badge badgeContent={3} color="secondary">
                  <NotificationsRoundedIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            <Tooltip title={mode === 'light' ? 'Switch to dark' : 'Switch to light'}>
              <IconButton onClick={toggleMode} aria-label="Toggle color mode">
                {mode === 'light' ? <DarkModeRoundedIcon /> : <LightModeRoundedIcon />}
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>

        <Box component="main" className="flex-1 p-4 md:p-6">
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
