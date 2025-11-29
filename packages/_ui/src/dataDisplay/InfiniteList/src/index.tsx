import React from 'react'
import type {
  InfiniteListFetcherProps as UseInfiniteListFetcherProps,
  UseInfiniteListProps,
} from '@useweb/use-infinite-list'
import useInfiniteList from '@useweb/use-infinite-list'

import InfiniteListBase, { type InfiniteListBaseProps } from '@useweb/ui/InfiniteListBase'

export type InfiniteListFetcherProps<FetcherPayloadProps = any, CursorProps = any> = {
  totalSize: UseInfiniteListFetcherProps<FetcherPayloadProps, CursorProps>['totalSize']
  latestCursor: UseInfiniteListFetcherProps<
    FetcherPayloadProps,
    CursorProps
  >['latestCursor']
  payload?: UseInfiniteListFetcherProps<
    FetcherPayloadProps,
    CursorProps
  >['fetcherPayload']
}

export type InfiniteListFetcherReturn<DataSchema> = {
  data: DataSchema[]
  nextCursor: UseInfiniteListFetcherProps<any, any>['latestCursor']
  totalSize: UseInfiniteListFetcherProps<any, any>['totalSize']
}

export type InfiniteListProps<
  DataSchema,
  FetcherPayloadProps = any,
  CursorProps = any,
> = {
  dataId: string | undefined
  fetcher: (
    props: InfiniteListFetcherProps<FetcherPayloadProps, CursorProps>,
  ) => Promise<InfiniteListFetcherReturn<DataSchema>>
  itemComponent: InfiniteListBaseProps<DataSchema>['itemComponent']
  sx?: InfiniteListBaseProps<DataSchema>['sx']
  listSx?: InfiniteListBaseProps<DataSchema>['listSx']
  loading: boolean
  loadingComponent: InfiniteListBaseProps<DataSchema>['loadingComponent']
  loadingItemsLength?: InfiniteListBaseProps<DataSchema>['loadingItemsLength']
  loadingButtonProps?: InfiniteListBaseProps<DataSchema>['loadingButtonProps']
  emptyMessageProps: InfiniteListBaseProps<DataSchema>['emptyMessageProps']
  useInfiniteListProps?: Partial<UseInfiniteListProps<DataSchema>>
  hasDataSx?: InfiniteListBaseProps<DataSchema>['hasDataSx']
  onGetError: (props: { error: any }) => any
}

export default function InfiniteList<
  DataSchema extends { id: string | number },
  FetcherPayloadProps = any,
  CursorProps = any,
>(defaultProps: InfiniteListProps<DataSchema, FetcherPayloadProps, CursorProps>) {
  const dataList = useInfiniteList<DataSchema>({
    id: defaultProps.dataId,
    fetcher: async (hookProps) => {
      const result = await defaultProps.fetcher({
        totalSize: hookProps.totalSize,
        latestCursor: hookProps.latestCursor,
        payload: hookProps.fetcherPayload,
      })
      return result
    },
    onGetError({ error }) {
      defaultProps.onGetError({
        error,
      })
    },
    ...(defaultProps.useInfiniteListProps ?? {}),
  })

  return (
    <InfiniteListBase
      data={dataList.data}
      error={dataList.error}
      loading={defaultProps.loading || dataList.loading}
      loadingMore={dataList.loadingMore}
      hasMoreData={dataList.hasMoreData}
      dataIsEmpty={dataList.dataIsEmpty}
      itemComponent={defaultProps.itemComponent}
      sx={defaultProps.sx}
      listSx={defaultProps.listSx}
      loadingComponent={defaultProps.loadingComponent}
      loadingItemsLength={defaultProps.loadingItemsLength}
      loadingButtonProps={defaultProps.loadingButtonProps}
      emptyMessageProps={defaultProps.emptyMessageProps}
      hasDataSx={defaultProps.hasDataSx}
      onLoadMore={dataList.getMoreData}
    />
  )
}
