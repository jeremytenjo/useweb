import React from 'react'
import { SWRConfig, SWRConfiguration } from 'swr'

type DataSchemaProps = () => {
  [key: string]: {
    id: string
    data: any
  }
}

export type UseDataFallbackProps<DataSchema extends DataSchemaProps> = {
  fallbackFn: DataSchema
  children: React.ReactNode
  swrConfigProps?: SWRConfiguration
}

export default function UseDataFallback<DataSchema extends DataSchemaProps>(
  props: UseDataFallbackProps<DataSchema>,
) {
  const fallback = React.useMemo(() => {
    return Object.entries(props.fallbackFn).reduce(
      (acc, [key, value]) => {
        acc[key] = {
          data: value.data,
          id: value.id,
        }
        return acc
      },
      {} as Record<string, { data: any; id: string }>,
    )
  }, [props.fallbackFn])

  console.log('fallback', fallback)

  return (
    <SWRConfig
      value={{
        revalidateIfStale: false,
        revalidateOnFocus: false,
        revalidateOnReconnect: false,
        revalidateOnMount: undefined,
        shouldRetryOnError: false,
        ...props.swrConfigProps,
        fallback,
      }}
    >
      {props.children}
    </SWRConfig>
  )
}
