import React from 'react'
import { SWRConfig, type SWRConfiguration } from 'swr'

import formatKey from '../../useData/src/utils/formatKey'

type DataSchemaProps = {
  [key: string]: {
    id: string
    data: any
  }
}

export type UseDataFallbackProps<DataSchema extends DataSchemaProps> = {
  fallback: DataSchema
  children: React.ReactNode
  swrConfigProps?: SWRConfiguration
}

export default function UseDataFallback<DataSchema extends DataSchemaProps>(
  props: UseDataFallbackProps<DataSchema>,
) {
  const fallback = React.useMemo(() => {
    return Object.entries(props.fallback).reduce(
      (acc, [, value]) => {
        acc[formatKey(value.id)] = value.data
        return acc
      },
      {} as Record<string, { data: any; id: string }>,
    )
  }, [props.fallback])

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
