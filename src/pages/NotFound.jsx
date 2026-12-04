import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

export default function NotFound() {
  return (
    <Box className="grid place-items-center py-24 text-center">
      <Typography variant="h1" component="h1">
        404
      </Typography>
      <Typography variant="body1" color="text.secondary" className="mt-1 mb-4">
        That page isn&apos;t part of this workspace.
      </Typography>
      <Button component={Link} to="/" variant="contained" disableElevation>
        Back to dashboard
      </Button>
    </Box>
  )
}
