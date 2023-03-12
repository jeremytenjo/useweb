import React from 'react'
import MuiPagination, {
  type PaginationProps as MuiPaginationProps,
} from '@mui/material/Pagination'

export type PaginationProps = MuiPaginationProps

/**
 * [API](https://mui.com/material-ui/api/pagination/)
 *
 * [Demo](https://mui.com/material-ui/react-pagination/)
 *
 * @example
 * <Pagination>Hello</Pagination>
 */
export default function Pagination(props: PaginationProps) {
  return <MuiPagination {...props} />
}
