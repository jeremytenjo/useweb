import { useEffect, useMemo } from 'react'
import useLocalStorage from '@useweb/use-local-storage'
import useSWR, { type MutatorOptions, useSWRConfig } from 'swr'

import formatKey from '../utils/formatKey'

import type { HandlerPayloadType } from '..'

export type LocalStorageOptionsTypes = {
  getterFunction?: (options: { key: string }) => any
  setterFunction?: (options: { key: string; data: any }) => void
  removeFunction?: (options: { key: string }) => void
}

export type GetOptions<DataSchema, FetcherPayloadProps extends object> = {
  fetcher?: (payload: FetcherPayloadProps) => DataSchema[] | Promise<DataSchema[]>
  fetcherPayload?: FetcherPayloadProps
  swrProps?: MutatorOptions
  onGet?: (props: { result: DataSchema[]; dataId: string }) => void
  onGetError?: (props: { error: any }) => void
  getOnMount?: boolean
  localStorageOptions?: LocalStorageOptionsTypes
  formatDataFn?: (props: { data: DataSchema[] }) => DataSchema[]
  initFetching?: boolean
  revalidateIfStale?: boolean
  revalidateOnFocus?: boolean
  revalidateOnReconnect?: boolean
  revalidateOnMount?: boolean
  shouldRetryOnError?: boolean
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
  firstItem: DataSchema | undefined
  lastItem: DataSchema | undefined
  id: string | null
  refetch: () => void
}

export default function useGet<DataSchema, FetcherPayloadProps extends object>(
  {
    id,
    defaultData = [],
    onChange = () => {
      return null
    },
    onlyLocalStorage,
    enableLocalStorage,
  }: HandlerPayloadType<DataSchema, FetcherPayloadProps, any>,
  {
    fetcher = () => {
      return []
    },
    fetcherPayload,
    swrProps = {},
    onGet = () => {
      return null
    },
    onGetError = () => {
      return null
    },
    getOnMount = true,
    localStorageOptions,
    formatDataFn = ({ data = [] }) => {
      return data
    },
    /** show loading on mount */
    initFetching,
    revalidateIfStale = false,
    revalidateOnFocus = false,
    revalidateOnReconnect = false,
    revalidateOnMount = undefined,
    shouldRetryOnError = false,
  }: GetOptions<DataSchema, FetcherPayloadProps> = {},
): GetReturn<DataSchema, FetcherPayloadProps> {
  const idIsStringUndefined = typeof id === 'string' && id.includes('undefined')

  useEffect(() => {
    if (idIsStringUndefined) {
      console.error(
        `useData id string includes undefined: ${id} - This causes the fetcher to run multiple times.`,
      )
    }
  }, [id])

  // SWR
  const swrKey = (prefix = '') => {
    return idIsStringUndefined ? null : getOnMount && id ? formatKey(prefix + id) : null
  }
  const swrId = useMemo(() => {
    return swrKey()
  }, [id])

  const localStorageKey = idIsStringUndefined
    ? () => {
        return undefined
      }
    : enableLocalStorage && id
      ? () => {
          return formatKey('localStorage_' + id)
        }
      : () => {
          return undefined
        }

  // https://swr.vercel.app/docs/mutation
  const { mutate: globalMutate, cache } = useSWRConfig()

  // Local storage
  const localStorageData = useLocalStorage(localStorageKey(), {
    localStorageOptions,
    onGet: (result) => {
      onGet({ result: formatDataFn({ data: result }), dataId: swrId })
      onChange({ latestData: formatDataFn({ data: result }) })
    },
  })

  // https://swr.vercel.app/docs/options
  const swr = useSWR(
    swrKey(),
    async () => {
      try {
        const fetcherRes = await fetcher(fetcherPayload || ({} as any))

        return fetcherRes
      } catch (error) {
        throw new Error(String(error), {
          cause: {
            dataId: swrKey(),
            ...(error.cause || {}),
          },
        })
      }
    },
    {
      onSuccess: (data = []) => {
        const result = formatDataFn({ data })
        enableLocalStorage && !onlyLocalStorage && localStorageData.update(result)
        onGet({ result, dataId: swrId })
        onChange({ latestData: result })
      },
      onError: (error) => {
        onGetError && onGetError({ error })
      },
      revalidateIfStale,
      revalidateOnFocus,
      revalidateOnReconnect,
      shouldRetryOnError,
      revalidateOnMount,
    },
  )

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
    globalMutate(
      swrKey(),
      async () => {
        return await fetcher(payload || (fetcherPayload as FetcherPayloadProps))
      },
      {
        revalidate: false,
        ...(swrProps || {}),
      },
    )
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

  const fetching = useMemo(() => {
    return getFetching()
  }, [swr.data, swr.error, localStorageData.data, localStorageData.error, swrKey()])

  const data = useMemo(() => {
    return getReturnData()
  }, [swr.data, localStorageData.data, defaultData])

  const error = swr.error || localStorageData.error

  // is fetching from fetcher, a way to show a loading state if local storage returns data but fetcher is still loading
  const fetchingNewData = !swr.data && !swr.error

  // makes sure that the latest data is returned, eg in dom listeners, firestore snapshot listeners
  const getLatestData = () => {
    let latestData = cache.get(swrKey())?.data || []

    // data is defined if user used infinite list data
    if (latestData.data) {
      latestData = latestData.data
    }

    return { latestData, dataId: swrKey() }
  }

  const refetch = () => {
    globalMutate(swrId)
  }

  const dataIsEmpty = Boolean(id && !fetching && Boolean(!data.length))
  const firstItem = useMemo(() => {
    return data?.[0]
  }, [data])
  const lastItem = useMemo(() => {
    return data?.[data?.length - 1]
  }, [data])

  return {
    exec,
    data,
    dataIsEmpty,
    fetching,
    error,
    update,
    fetchingNewData,
    getLatestData,
    firstItem,
    lastItem,
    id: swrId,
    refetch,
  }
}

// utils

export function genDataId<PayloadSchema>(props: {
  id: string
  payload: PayloadSchema
  undefinedUntilTrue: (keyof PayloadSchema)[]
}) {
  const payload = props.payload || {}
  let dataId: string | undefined = props.id

  if (props === undefined) {
    return { dataId }
  } else {
    if (props.undefinedUntilTrue?.length) {
      for (const [key1, value1] of Object.entries(payload)) {
        if (props.undefinedUntilTrue.includes(key1 as any) && value1 === undefined) {
          return {
            dataId: undefined,
          }
        }
      }
    }

    const params = new URLSearchParams()

    for (const [key2, value2] of Object.entries(payload).sort()) {
      if (value2 !== undefined) {
        params.append(key2, String(value2))
      }
    }

    dataId = params.size ? `${dataId}/${params.toString()}` : undefined
  }

  return { dataId }
}
