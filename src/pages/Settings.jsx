import { useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Switch from '@mui/material/Switch'
import FormControlLabel from '@mui/material/FormControlLabel'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { useColorMode } from '../theme/colorModeContext'

const TIMEZONES = ['UTC', 'Asia/Kolkata', 'Europe/London', 'America/New_York', 'Asia/Tokyo']
const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'JPY']

function Section({ title, description, children }) {
  return (
    <Paper className="p-4 md:p-5">
      <Typography variant="h2" component="h2">
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" className="mt-0.5">
        {description}
      </Typography>
      <Divider className="!my-4" />
      {children}
    </Paper>
  )
}

export default function Settings() {
  const { mode, toggleMode } = useColorMode()
  const [form, setForm] = useState({
    workspace: 'Northwind Trading',
    email: 'vamsi@northwind.example',
    timezone: 'Asia/Kolkata',
    currency: 'USD',
  })
  const [alerts, setAlerts] = useState({ weekly: true, failedPayments: true, churn: false })
  const [saved, setSaved] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const toggleAlert = (key) => (e) => setAlerts((a) => ({ ...a, [key]: e.target.checked }))

  const submit = (e) => {
    e.preventDefault()
    // No backend wired up — this is where the PATCH would go.
    setSaved(true)
  }

  return (
    <Box component="form" onSubmit={submit} className="flex max-w-3xl flex-col gap-4 md:gap-6">
      <Section title="Workspace" description="Shown on invoices and customer-facing email.">
        <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Workspace name"
            value={form.workspace}
            onChange={set('workspace')}
            size="small"
            fullWidth
          />
          <TextField
            label="Billing email"
            type="email"
            value={form.email}
            onChange={set('email')}
            size="small"
            fullWidth
          />
          <TextField
            select
            label="Time zone"
            value={form.timezone}
            onChange={set('timezone')}
            size="small"
            fullWidth
          >
            {TIMEZONES.map((t) => (
              <MenuItem key={t} value={t}>
                {t}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Reporting currency"
            value={form.currency}
            onChange={set('currency')}
            size="small"
            fullWidth
            helperText="Historical figures are not re-converted."
          >
            {CURRENCIES.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Section>

      <Section title="Appearance" description="Applies to this browser only.">
        <FormControlLabel
          control={<Switch checked={mode === 'dark'} onChange={toggleMode} />}
          label="Dark mode"
        />
        <Typography variant="caption" color="text.secondary" className="mt-1 block">
          Chart colors are re-stepped for the dark surface rather than inverted, so series stay
          distinguishable in both modes.
        </Typography>
      </Section>

      <Section title="Alerts" description="Delivered to the billing email above.">
        <Box className="flex flex-col">
          <FormControlLabel
            control={<Switch checked={alerts.weekly} onChange={toggleAlert('weekly')} />}
            label="Weekly revenue digest"
          />
          <FormControlLabel
            control={
              <Switch checked={alerts.failedPayments} onChange={toggleAlert('failedPayments')} />
            }
            label="Failed payments"
          />
          <FormControlLabel
            control={<Switch checked={alerts.churn} onChange={toggleAlert('churn')} />}
            label="Customer flagged at risk"
          />
        </Box>
      </Section>

      <Box className="flex items-center gap-2">
        <Button type="submit" variant="contained" disableElevation>
          Save changes
        </Button>
        <Button type="reset" variant="text" color="inherit">
          Discard
        </Button>
      </Box>

      <Snackbar
        open={saved}
        autoHideDuration={3000}
        onClose={() => setSaved(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSaved(false)}>
          Settings saved
        </Alert>
      </Snackbar>
    </Box>
  )
}
