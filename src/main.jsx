import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { StyledEngineProvider } from '@mui/material/styles'
import ColorModeProvider from './theme/ColorModeProvider'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* enableCssLayer puts MUI's emotion output in `@layer mui`, which the
        layer order in index.css ranks below Tailwind's utilities. Without it,
        MUI's unlayered styles outrank every Tailwind class. */}
    <StyledEngineProvider enableCssLayer>
      <ColorModeProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ColorModeProvider>
    </StyledEngineProvider>
  </StrictMode>,
)
