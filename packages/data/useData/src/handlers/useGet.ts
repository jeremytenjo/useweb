import { useEffect, useMemo, useState } from 'react'
import useSWR, { useSWRConfig } from 'swr'
import useLocalStorage from '@useweb/use-local-storage'

import type { HandlerPayloadType } from '..'
import formatKey from '../utils/formatKey'

export type LocalStorageOptionsTypes = {
  getterFunction?: (options: { key: string }) => any
  setterFunction?: (options: { key: string; data: any }) => void
  removeFunction?: (options: { key: string }) => void
}

export type GetOptions<DataSchema, FetcherPayloadProps extends object> = {
  fetcher?: (payload: FetcherPayloadProps) => DataSchema[] | Promise<DataSchema[]>
  fetcherPayload?: FetcherPayloadProps
  onGet?: (props: { result: DataSchema[] }) => void
  onGetError?: (props: { error: any }) => void
  getOnMount?: boolean
  localStorageOptions?: LocalStorageOptionsTypes
  formatDataFn?: (props: { data: DataSchema[] }) => DataSchema[]
  initFetching?: boolean
}

export type GetReturn<DataSchema, FetcherPayloadProps extends object> = {
  data: DataSchema[]
  dataIsEmpty: boolean
  fetching: boolean
  error: Error
  exec: (fetcherPayload?: FetcherPayloadProps) => void
  update: ({ newData }: { newData: DataSchema[] | undefined }) => any
  fetchingNewData: boolean
  getLatestData: () => { latestData: DataSchema[]; dataId: string | null }
}

export default function useGet<DataSchema, FetcherPayloadProps extends object>(
  {
    id,
    defaultData = [],
    onChange = () => null,
    onlyLocalStorage,
    enableLocalStorage,
  }: HandlerPayloadType<DataSchema, FetcherPayloadProps, any>,
  {
    fetcher = () => [],
    fetcherPayload,
    onGet = () => null,
    onGetError = () => null,
    getOnMount = true,
    localStorageOptions,
    formatDataFn = ({ data = [] }) => data,
    /** show loading on mount */
    initFetching,
  }: GetOptions<DataSchema, FetcherPayloadProps> = {},
): GetReturn<DataSchema, FetcherPayloadProps> {
  useEffect(() => {
    if (typeof id === 'string' && id.includes('undefined')) {
      throw new Error(
        `useData id string includes undefined: ${id} - This cause the fetcher to run multiple times.`,
      )
    }
  }, [id])

  const [hasFetched, setHasFetched] = useState<boolean>(false)

  // SWR
  const swrKey = (prefix = '') => (getOnMount && id ? formatKey(prefix + id) : null)

  const localStorageKey =
    enableLocalStorage && id ? () => formatKey('localStorage_' + id) : () => undefined

  // https://swr.vercel.app/docs/mutation
  const { mutate: globalMutate, cache } = useSWRConfig()

  // Local storage
  const localStorageData = useLocalStorage(localStorageKey(), {
    localStorageOptions,
    onGet: (result) => {
      onGet({ result: formatDataFn({ data: result }) })
      onChange({ latestData: formatDataFn({ data: result }) })
    },
  })

  // https://swr.vercel.app/docs/options
  const swr = useSWR(swrKey(), async () => await fetcher(fetcherPayload || ({} as any)), {
    onSuccess: (data) => {
      enableLocalStorage && !onlyLocalStorage && localStorageData.update(data)
      onGet({ result: formatDataFn({ data }) })
      onChange({ latestData: formatDataFn({ data }) })
      setHasFetched(true)
    },
    onError: (error) => {
      onGetError(error)
      setHasFetched(true)
    },
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    shouldRetryOnError: false,
  })

  // Functions
  const update = ({ newData = [] }: { newData: DataSchema[] | undefined }) => {
    enableLocalStorage && localStorageData.update(newData)

    if (id) {
      swr.mutate(newData, false)
    }
  }

  const getReturnData = () => {
    let data = defaultData

    if (swr.data) {
      data = swr.data
    } else if (localStorageData.data && enableLocalStorage && getOnMount) {
      data = localStorageData.data
    }

    return formatDataFn({ data })
  }

  const exec = (payload: FetcherPayloadProps | undefined) => {
    globalMutate(swrKey(), async () => await fetcher(payload as FetcherPayloadProps), {
      revalidate: false,
    })
  }

  const getDatsIsEmpty = () => {
    // check if fetcher returns empty data
    let dataIsEmpty = true
    const swrKeyData = cache.get(swrKey())?.data || []

    if (swrKeyData) {
      // change to swrKeyData.data in swr v2
      const formattedData = formatDataFn({ data: swrKeyData })

      dataIsEmpty =
        formattedData.length === 0 &&
        (enableLocalStorage ? localStorageData?.data?.length === 0 : true)
    }

    return dataIsEmpty
  }

  const getFetching = () => {
    const fetching = false

    if (!swrKey() && !initFetching) {
      return false
    }

    if (
      !swr.data &&
      !swr.error &&
      !localStorageData.data &&
      !localStorageData.error &&
      !localStorageData.data?.length
    ) {
      return true
    }

    return fetching
  }

  // Return values

  const fetching = useMemo(
    () => getFetching(),
    [swr.data, swr.error, localStorageData.data, localStorageData.error, swrKey()],
  )

  const data = useMemo(
    () => getReturnData(),
    [swr.data, localStorageData.data, defaultData],
  )

  const error = swr.error || localStorageData.error

  const dataIsEmpty = useMemo(() => getDatsIsEmpty(), [cache.get(swrKey())?.data, data])

  // is fetching from fetcher, a way to show a loading state if local storage returns data but fetcher is still loading
  const fetchingNewData = !swr.data && !swr.error

  // makes sure that the latest data is returned, eg in dom listeners, firestore snapshot listeners
  const getLatestData = () => {
    const latestData = cache.get(swrKey())?.data || []

    return { latestData, dataId: swrKey() }
  }

  return {
    exec,
    data,
    dataIsEmpty: hasFetched && !fetching && dataIsEmpty,
    fetching,
    error,
    update,
    fetchingNewData,
    getLatestData,
  }
}
