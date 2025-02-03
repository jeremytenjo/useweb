import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Skeleton from '@useweb/ui/Skeleton'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type TableRowProps = {
  gridTemplateColumns:
    | string
    | string[]
    | {
        xs?: string
        sm?: string
        md?: string
        lg?: string
      }

  columns: {
    content: any
    sx?: BoxProps['sx']
  }[]
  loading?: boolean
  isHeader?: boolean
  isLast?: boolean
  sx?: BoxProps['sx']
}

export default function TableRow(defaultProps: TableRowProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<TableRowProps>({
    defaultProps,
    componentName: 'TableRow',
  })

  return (
    <Box
      data-id='TableRow'
      data-is-header={String(Boolean(props.isHeader))}
      data-is-loading={String(Boolean(props.loading))}
      data-is-last={String(Boolean(props.isLast))}
      sx={{
        display: 'grid',
        gridTemplateColumns: props.gridTemplateColumns,
        borderBottom: '1px solid #E7E7E7',
        borderRadius: props.isLast ? '0 0 6px 6px' : props.isHeader ? '6px 6px 0 0' : '0',
        backgroundColor: props.isHeader ? 'gray.50' : 'neutral.100',
        p: '11px 16px',
        alignItems: 'start',
        gap: '40px',
        justifyItems: 'start',
        transition: '0.3s',
        pointerEvents: props.loading ? 'none' : 'auto',

        '&:last-child': {
          borderBottom: 'none',
        },

        ...(props.isHeader
          ? {
              '& *': {
                color: 'neutral.600',
                fontWeight: 600,
                fontSize: '12px',
              },
            }
          : {}),

        ...(themeStyleOverrides ?? {}),
        ...(props.sx ?? {}),
      }}
    >
      {props?.columns?.map((column, index) => {
        if (column.content === undefined) {
          return null
        }

        return (
          <Skeleton key={Math.random()} loading={props.loading}>
            <Box
              key={index}
              data-id='Column'
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'start',
                width: '100%',
                ...(column.sx ?? {}),
              }}
            >
              {column.content}
            </Box>
          </Skeleton>
        )
      })}
    </Box>
  )
}

type TableRowSkeletonsProps = {
  gridTemplateColumns: string
  columnsLength: number
  isLast?: boolean
  rowsLength?: number
}

export function TableRowSkeletons(props: TableRowSkeletonsProps) {
  console.log('props', props)

  const rows = Array.from({ length: props.rowsLength || 5 }).map(() => ({
    id: Math.random(),
  }))

  const columns: TableRowProps['columns'] = Array.from({
    length: props.columnsLength,
  }).map(() => ({
    content: <Skeleton loading>column</Skeleton>,
  }))

  console.log('columns', columns)

  return (
    <>
      {rows.map((row, index) => {
        return (
          <TableRow
            key={row.id}
            loading
            isLast={index === rows.length - 1}
            gridTemplateColumns={props.gridTemplateColumns}
            columns={columns}
          />
        )
      })}
    </>
  )
}
