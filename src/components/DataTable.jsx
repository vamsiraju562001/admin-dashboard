import { useMemo, useState } from 'react'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TablePagination from '@mui/material/TablePagination'
import TableRow from '@mui/material/TableRow'
import TableSortLabel from '@mui/material/TableSortLabel'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import InputAdornment from '@mui/material/InputAdornment'
import Typography from '@mui/material/Typography'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'

/*
 * Reusable table with search, dimension filters, sort and pagination.
 *
 * columns: [{ key, label, align?, sortable?, render?, sortValue? }]
 * filters: [{ key, label, options: string[] }]  — matched against row[key]
 * searchKeys: which fields the search box scans
 *
 * All three controls sit in one row above the table, and each one resets the
 * page so you never land on an out-of-range page after narrowing the set.
 */
export default function DataTable({
  columns,
  rows,
  searchKeys = [],
  filters = [],
  initialSort,
  rowsPerPageOptions = [10, 25, 50],
}) {
  const [query, setQuery] = useState('')
  const [filterValues, setFilterValues] = useState({})
  const [sort, setSort] = useState(initialSort ?? { key: columns[0].key, dir: 'asc' })
  const [page, setPage] = useState(0)
  const [perPage, setPerPage] = useState(rowsPerPageOptions[0])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()

    const matched = rows.filter((row) => {
      const hitsQuery =
        !q || searchKeys.some((k) => String(row[k] ?? '').toLowerCase().includes(q))
      const hitsFilters = filters.every((f) => {
        const picked = filterValues[f.key]
        return !picked || row[f.key] === picked
      })
      return hitsQuery && hitsFilters
    })

    const col = columns.find((c) => c.key === sort.key)
    const valueOf = col?.sortValue ?? ((row) => row[sort.key])

    return [...matched].sort((a, b) => {
      const av = valueOf(a)
      const bv = valueOf(b)
      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av).localeCompare(String(bv))
      return sort.dir === 'asc' ? cmp : -cmp
    })
  }, [rows, query, filterValues, sort, columns, searchKeys, filters])

  const pageRows = visible.slice(page * perPage, page * perPage + perPage)

  const toggleSort = (key) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }))

  const setFilter = (key, value) => {
    setFilterValues((v) => ({ ...v, [key]: value }))
    setPage(0)
  }

  return (
    <Paper className="overflow-hidden">
      <Box
        className="flex flex-wrap items-center gap-3 p-3"
        sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
        {searchKeys.length > 0 && (
          <TextField
            size="small"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(0)
            }}
            placeholder="Search…"
            className="w-full sm:w-64"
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
        )}

        {filters.map((f) => (
          <TextField
            key={f.key}
            select
            size="small"
            label={f.label}
            value={filterValues[f.key] ?? ''}
            onChange={(e) => setFilter(f.key, e.target.value)}
            className="w-full sm:w-44"
          >
            <MenuItem value="">All</MenuItem>
            {f.options.map((o) => (
              <MenuItem key={o} value={o}>
                {o}
              </MenuItem>
            ))}
          </TextField>
        ))}

        <Box className="flex-1" />

        <Typography variant="body2" color="text.secondary" className="whitespace-nowrap">
          {visible.length} of {rows.length}
        </Typography>
      </Box>

      <TableContainer>
        <Table size="small" stickyHeader>
          <TableHead>
            <TableRow>
              {columns.map((c) => (
                <TableCell
                  key={c.key}
                  align={c.align ?? 'left'}
                  sortDirection={sort.key === c.key ? sort.dir : false}
                >
                  {c.sortable === false ? (
                    c.label
                  ) : (
                    <TableSortLabel
                      active={sort.key === c.key}
                      direction={sort.key === c.key ? sort.dir : 'asc'}
                      onClick={() => toggleSort(c.key)}
                    >
                      {c.label}
                    </TableSortLabel>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {pageRows.map((row) => (
              <TableRow key={row.id} hover>
                {columns.map((c) => (
                  <TableCell key={c.key} align={c.align ?? 'left'}>
                    {c.render ? c.render(row) : row[c.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))}

            {pageRows.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    Nothing matches those filters.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={visible.length}
        page={page}
        onPageChange={(_, p) => setPage(p)}
        rowsPerPage={perPage}
        onRowsPerPageChange={(e) => {
          setPerPage(Number(e.target.value))
          setPage(0)
        }}
        rowsPerPageOptions={rowsPerPageOptions}
        sx={{ borderTop: 1, borderColor: 'divider' }}
      />
    </Paper>
  )
}
