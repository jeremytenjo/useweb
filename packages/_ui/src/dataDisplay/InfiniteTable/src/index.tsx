import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import type {
  InfiniteListFetcherProps,
  UseInfiniteListProps,
} from '@useweb/use-infinite-list'
import useInfiniteList from '@useweb/use-infinite-list'
import TableRow, { TableRowSkeletons, type TableRowProps } from '@useweb/ui/TableRow'
import ErrorMessage from '@useweb/ui/ErrorMessage'
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage'
import EmptyMessage from '@useweb/ui/EmptyMessage'
import Button from '@useweb/ui/Button'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type InfiniteTableFetcherProps<
  FetcherPayloadProps = any,
  CursorProps = any,
> = InfiniteListFetcherProps<FetcherPayloadProps, CursorProps>

export type InfiniteTableFetcherReturn<DataSchema> = {
  data: DataSchema[]
  nextCursor: InfiniteListFetcherProps<any, any>['latestCursor']
  totalSize: InfiniteListFetcherProps<any, any>['totalSize']
}

export type InfiniteTableProps<
  DataSchema,
  FetcherPayloadProps = any,
  CursorProps = any,
> = {
  dataId: string | undefined
  currentUserUid: string | undefined
  fetcher: (
    props: InfiniteTableFetcherProps<FetcherPayloadProps, CursorProps>,
  ) => Promise<InfiniteTableFetcherReturn<DataSchema>>
  gridTemplateColumns: string
  headerProps: {
    columns: TableRowProps['columns']
    sx?: TableRowProps['sx']
  }
  emptyMessageProps: EmptyMessageProps
  loading: boolean
  list: (props: { dataListFn: ReturnType<typeof useInfiniteList<DataSchema>> }) => any
  onGetError: (props: { error: any }) => any
  useInfiniteListProps?: Partial<UseInfiniteListProps<DataSchema>>
  skeletonRowsCount?: number
  sx?: BoxProps['sx']
}

export default function InfiniteTable<
  DataSchema,
  FetcherPayloadProps = any,
  CursorProps = any,
>(defaultProps: InfiniteTableProps<DataSchema, FetcherPayloadProps, CursorProps>) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    InfiniteTableProps<DataSchema, FetcherPayloadProps, CursorProps>
  >({
    defaultProps,
    componentName: 'InfiniteTable',
  })

  const dataList = useInfiniteList<DataSchema>({
    id: props.dataId,
    fetcher: props.fetcher,
    onGetError({ error }) {
      props.onGetError({
        error,
      })
    },
    ...(props.useInfiniteListProps ?? {}),
  })

  const showError = dataList.error
  const showEmpty =
    (dataList.dataIsEmpty && !showError) || (!props.loading && !props.dataId)
  const loading = (props.loading || dataList.loading) && !showEmpty

  return (
    <Box
      data-id='InfiniteTable'
      sx={{
        display: 'grid',
        gap: 2,
        borderRadius: '14px',
        border: '1px solid #E7E7E7',
        overflow: 'hidden',
        ...(themeStyleOverrides ?? {}),
        ...props.sx,
      }}
    >
      {/* Table */}
      <Box
        data-id='InfiniteTableList'
        sx={{
          display: 'grid',
          overflowX: 'auto',
        }}
      >
        {/* Header */}
        <TableRow
          isHeader
          gridTemplateColumns={props.gridTemplateColumns}
          {...props.headerProps}
          sx={{
            ...props.headerProps.sx,
          }}
        />

        {/* Data */}
        {!dataList.loading &&
          !showError &&
          !dataList.dataIsEmpty &&
          props.list({
            dataListFn: dataList,
          })}

        {/* Loading */}
        {loading && (
          <TableRowSkeletons
            columnsLength={props.headerProps?.columns?.length}
            gridTemplateColumns={props.gridTemplateColumns}
            rowsLength={props.skeletonRowsCount}
          />
        )}
      </Box>

      {/* Error */}
      {showError && (
        <ErrorMessage
          error={dataList.error}
          message={'Error loading. Please refresh the page.'}
          sx={{
            mt: -2,
            border: 'none !important',
          }}
        />
      )}

      {/* Empty */}
      {showEmpty && (
        <Box
          data-id='InfiniteTableEmpty'
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            mt: -2,
            p: 2,
          }}
        >
          <Box data-id='Inner' sx={{}}>
            <EmptyMessage {...props.emptyMessageProps} />
          </Box>
        </Box>
      )}

      {/* Pagination */}
      {dataList.hasMoreData && (
        <Box
          data-id='InfiniteTablePagination'
          sx={{
            mt: -2,
            px: 2,
            py: 1,
            borderTop: '1px solid #E7E7E7',
          }}
        >
          <Button
            name='InfiniteTablePaginationLoadMoreButton'
            variant={'loadMore' as any}
            onClick={dataList.getMoreData}
            loading={dataList.loadingMore}
          >
            Load More
          </Button>
        </Box>
      )}
    </Box>
  )
}
