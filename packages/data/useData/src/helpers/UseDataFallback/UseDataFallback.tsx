import React from 'react'
import { SWRConfig, SWRConfiguration } from 'swr'

type DataSchemaProps = {
  [key: `_${string}`]: any
}

export type UseDataFallbackProps<DataSchema extends DataSchemaProps> = {
  fallback: DataSchema
  children: React.ReactNode
  swrConfigProps?: SWRConfiguration
}

export default function UseDataFallback<DataSchema extends DataSchemaProps>(
  props: UseDataFallbackProps<DataSchema>,
) {
  return (
    <SWRConfig
      value={{
        revalidateIfStale: false,
        revalidateOnFocus: false,
        revalidateOnReconnect: false,
        revalidateOnMount: undefined,
        shouldRetryOnError: false,
        ...props.swrConfigProps,
        fallback: props.fallback,
      }}
    >
      {props.children}
    </SWRConfig>
  )
}
