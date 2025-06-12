import React from 'react'
import { SWRConfig, SWRConfiguration } from 'swr'

export type UseDataFallbackProps<DataSchema> = {
  fallback: DataSchema
  children: React.ReactNode
  swrConfigProps?: SWRConfiguration
}

export default function UseDataFallback<DataSchema>(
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
