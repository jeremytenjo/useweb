import { useEffect, useState } from 'react'
import useSWR, { type MutatorOptions, mutate as swrMutate, useSWRConfig } from 'swr'

import formatKey from './utils/formatKey'

export { default as useInfiniteListCache } from './helpers/useInfiniteListCache/useInfiniteListCache'

type FetcherReturnSchema<DataSchema, CursorProps> = {
  data: DataSchema[]
  nextCursor: CursorProps
  totalSize: number
  totalTableSize?: number
}

export type InternalFetcherReturn<DataSchema, CursorProps> = FetcherReturnSchema<
  DataSchema,
  CursorProps
> & {
  hasMoreData: boolean
}

export type InfiniteListFetcherProps<FetcherPayloadProps, CursorProps> = {
  fetcherPayload: FetcherPayloadProps | undefined
  latestCursor: CursorProps
  totalSize: number
}

export type InfiniteListFetcherReturn<DataSchema, CursorProps> = Promise<
  FetcherReturnSchema<DataSchema, CursorProps>
>

export type UseInfiniteListProps<
  DataSchema,
  FetcherPayloadProps = any,
  CursorProps = any,
> = {
  id: string | undefined
  fetcher: (
    props: InfiniteListFetcherProps<FetcherPayloadProps, CursorProps>,
  ) => InfiniteListFetcherReturn<DataSchema, CursorProps>
  fetcherPayload?: FetcherPayloadProps | undefined
  onGetError?: (props: { error: any }) => void
  swrProps?: MutatorOptions
  initFetching?: boolean
  onDataLengthChange?: (props: { dataLength: number }) => any
  revalidateIfStale?: boolean
}

export default function useInfiniteList<
  DataSchema,
  FetcherPayloadProps = any,
  CursorProps = any,
>(props: UseInfiniteListProps<DataSchema, FetcherPayloadProps>) {
  const [loadingMore, setMoreLoading] = useState(false)
  const [error, setError] = useState(false)

  const swrKey = (prefix = '') => {
    return props.id ? formatKey(prefix + props.id) : null
  }

  const getHasMoreData = (p: { dataLength: number; totalSize: number }) => {
    return {
      hasMoreData: p.dataLength < p.totalSize,
    }
  }

  // https://swr.vercel.app/docs/options
  const { mutate: globalMutate, cache } = useSWRConfig()
  const swr = useSWR(
    swrKey(),
    async () => {
      const fetcherRes = await props.fetcher({
        fetcherPayload: props.fetcherPayload || ({} as any),
        latestCursor: undefined,
        totalSize: 0,
      })

      const { hasMoreData } = getHasMoreData({
        dataLength: fetcherRes.data?.length,
        totalSize: fetcherRes.totalSize,
      })

      return { ...fetcherRes, hasMoreData }
    },
    {
      onSuccess: () => {
        setError(false)
      },
      onError: (error: any) => {
        setError(error)
        props.onGetError && props.onGetError({ error })
      },
      revalidateIfStale: props?.revalidateIfStale || false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      shouldRetryOnError: false,
    },
  )

  // loading
  const loading = !swr.data && !swr.error

  // data
  const data = swr.data?.data || []

  // hasMoreData
  const hasMoreData = swr.data?.hasMoreData

  // dataIsEmpty
  const dataIsEmpty = Boolean(props.id && !loading && Boolean(!data.length))

  useEffect(() => {
    if (dataIsEmpty) {
      swrMutate(swrKey())
    }
  }, [dataIsEmpty])

  const getMoreData = async () => {
    setMoreLoading(true)
    setError(false)

    try {
      const latestData: FetcherReturnSchema<DataSchema, CursorProps> = cache.get(swrKey())
        ?.data || {
        data: [],
        nextCursor: null,
        totalSize: undefined,
      }

      const moreData = await props.fetcher({
        fetcherPayload: props.fetcherPayload,
        latestCursor: latestData.nextCursor,
        totalSize: latestData.totalSize,
      })

      const updatedList = [...latestData.data, ...moreData.data]

      const { hasMoreData } = getHasMoreData({
        dataLength: updatedList.length,
        totalSize: moreData.totalSize,
      })

      const updatedData: InternalFetcherReturn<DataSchema, CursorProps> = {
        data: updatedList,
        nextCursor: moreData.nextCursor,
        totalSize: moreData.totalSize,
        hasMoreData,
      }

      globalMutate(swrKey(), updatedData, {
        revalidate: false,
        ...(props.swrProps || {}),
      })
    } catch (error: any) {
      setError(error)
    } finally {
      setMoreLoading(false)
    }
  }

  useEffect(() => {
    if (props?.onDataLengthChange) {
      props.onDataLengthChange({
        dataLength: data?.length || 0,
      })
    }
  }, [data.length, props.onDataLengthChange])

  return {
    loading,
    data,
    getMoreData,
    loadingMore,
    hasMoreData,
    error,
    dataIsEmpty,
    dataId: props.id,
  }
}
