import { createContext, useContext } from 'react'

// Split out from ColorModeProvider so that file exports only a component and
// stays eligible for React Fast Refresh.
export const ColorModeContext = createContext({ mode: 'light', toggleMode: () => {} })

export const useColorMode = () => useContext(ColorModeContext)
