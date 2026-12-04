import { useState } from 'react'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import ShowChartRoundedIcon from '@mui/icons-material/ShowChartRounded'
import TableRowsRoundedIcon from '@mui/icons-material/TableRowsRounded'

/*
 * Wrapper for every plot on the page. The Chart/Table toggle is not a nicety:
 * it is the documented relief for colors below 3:1 against the light surface,
 * and it is the non-visual path to the same numbers. `table` is
 * { columns: [{key, label, align}], rows: [...] }.
 */
export default function ChartCard({ title, subtitle, height = 280, table, children }) {
  const [view, setView] = useState('chart')

  return (
    <Paper className="flex flex-col p-4">
      <Box className="mb-3 flex items-start justify-between gap-3">
        <Box className="min-w-0">
          <Typography variant="h2" component="h2">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" className="mt-0.5">
              {subtitle}
            </Typography>
          )}
        </Box>

        {table && (
          <ToggleButtonGroup
            size="small"
            exclusive
            value={view}
            onChange={(_, next) => next && setView(next)}
            aria-label="Chart or table view"
          >
            <ToggleButton value="chart" aria-label="Chart view">
              <ShowChartRoundedIcon fontSize="small" />
            </ToggleButton>
            <ToggleButton value="table" aria-label="Table view">
              <TableRowsRoundedIcon fontSize="small" />
            </ToggleButton>
          </ToggleButtonGroup>
        )}
      </Box>

      {view === 'chart' ? (
        <Box style={{ height }}>{children}</Box>
      ) : (
        <Box style={{ height }} className="overflow-auto">
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                {table.columns.map((c) => (
                  <TableCell key={c.key} align={c.align ?? 'left'}>
                    {c.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {table.rows.map((row, i) => (
                <TableRow key={i} hover>
                  {table.columns.map((c) => (
                    <TableCell key={c.key} align={c.align ?? 'left'}>
                      {row[c.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      )}
    </Paper>
  )
}
