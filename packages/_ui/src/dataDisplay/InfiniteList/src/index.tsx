import React from 'react'
import Box from '@useweb/ui/Box'
import type {
  InfiniteListFetcherProps as UseInfiniteListFetcherProps,
  UseInfiniteListProps,
} from '@useweb/use-infinite-list'
import useInfiniteList from '@useweb/use-infinite-list'
import ErrorMessage from '@useweb/ui/ErrorMessage'
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage'
import EmptyMessage from '@useweb/ui/EmptyMessage'
import type { ButtonProps } from '@useweb/ui/Button'
import Button from '@useweb/ui/Button'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type InfiniteListFetcherProps = {
  totalSize: UseInfiniteListFetcherProps<any, any>['totalSize']
  latestCursor: UseInfiniteListFetcherProps<any, any>['latestCursor']
}

export type InfiniteListFetcherReturn<DataSchema> = {
  data: DataSchema[]
  nextCursor: UseInfiniteListFetcherProps<any, any>['latestCursor']
  totalSize: UseInfiniteListFetcherProps<any, any>['totalSize']
}

export type InfiniteListProps<DataSchema> = {
  dataId: string | undefined
  fetcher: (
    props: InfiniteListFetcherProps,
  ) => Promise<InfiniteListFetcherReturn<DataSchema>>
  itemComponent: (props: { data: DataSchema; index: number }) => any
  sx?: ButtonProps['sx']
  listSx?: ButtonProps['sx']
  loading: boolean
  loadingComponent: React.ReactNode
  loadingItemsLength?: number
  loadingButtonProps?: Partial<ButtonProps>
  onGetError: (props: { error: any }) => any
  emptyMessageProps: EmptyMessageProps
  useInfiniteListProps?: Partial<UseInfiniteListProps<DataSchema>>
}

export default function InfiniteList<DataSchema extends { id: string | number }>(
  defaultProps: InfiniteListProps<DataSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    InfiniteListProps<DataSchema>
  >({
    defaultProps,
    componentName: 'InfiniteList',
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
  const arrayfrom = Array.from({ length: props.loadingItemsLength || 10 }).map(
    (_, id) => ({
      id: id.toString(),
    }),
  )
  const showError = dataList.error
  const showEmpty = dataList.dataIsEmpty && !showError
  const loading = (props.loading || dataList.loading) && !showEmpty

  return (
    <Box
      data-id='InfiniteList'
      sx={{
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
      }}
    >
      {/* Data */}
      <Box
        data-id='InfiniteList_Data'
        component='ul'
        sx={{
          display: 'grid',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          gap: 2,

          '& li': {
            display: 'contents',
          },

          ...(props.listSx || {}),
        }}
      >
        {!dataList.loading &&
          !showError &&
          !dataList.dataIsEmpty &&
          dataList.data.map((data, index) => (
            <li key={data.id}>{props.itemComponent({ data, index })}</li>
          ))}

        {/* Loading */}
        {loading && arrayfrom.map((_, id) => <li key={id}>{props.loadingComponent}</li>)}
      </Box>

      {/* Error */}
      {showError && (
        <ErrorMessage
          data-id='InfiniteList_Error'
          error={dataList.error}
          message={'Error loading. Please refresh the page.'}
          sx={{
            borderRadius: '0 0 6px 6px',
          }}
        />
      )}

      {/* Empty */}
      {showEmpty && (
        <Box
          data-id='InfiniteList_Empty'
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box data-id='Inner' sx={{}}>
            <EmptyMessage {...props.emptyMessageProps} />
          </Box>
        </Box>
      )}

      {/* Pagination */}
      {dataList.hasMoreData && (
        <Button
          data-id='InfiniteList_LoadMoreButton'
          name='LoadMore'
          onClick={dataList.getMoreData}
          loading={dataList.loadingMore}
          {...(props.loadingButtonProps ?? {})}
          sx={{ mt: 2, ...(props.loadingButtonProps?.sx || {}) }}
        >
          Load More
        </Button>
      )}
    </Box>
  )
}
