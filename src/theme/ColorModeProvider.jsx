import { useCallback, useEffect, useMemo, useState } from 'react'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { ColorModeContext } from './colorModeContext'
import { buildTheme } from './index'

// Kept in sync with the pre-paint stamp in index.html.
const STORAGE_KEY = 'admin-dashboard:color-mode'

function initialMode() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function ColorModeProvider({ children }) {
  const [mode, setMode] = useState(initialMode)

  // index.css keys its token overrides off this attribute, so Tailwind
  // utilities and MUI components flip together.
  useEffect(() => {
    document.documentElement.dataset.theme = mode
    localStorage.setItem(STORAGE_KEY, mode)
  }, [mode])

  const toggleMode = useCallback(
    () => setMode((m) => (m === 'light' ? 'dark' : 'light')),
    [],
  )

  const theme = useMemo(() => buildTheme(mode), [mode])
  const ctx = useMemo(() => ({ mode, toggleMode }), [mode, toggleMode])

  return (
    <ColorModeContext.Provider value={ctx}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}
