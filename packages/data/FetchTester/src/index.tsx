import React from 'react'
import useFetch, { type RequestProps } from '@useweb/use-fetch'
import FetchingUi, { type FetchingUiProps } from '@useweb/fetching-ui'

export type FetchTesterProps<ResultProps = any, ExecProps = any> = {
  url: string
  payload?: RequestProps
} & FetchingUiProps<ResultProps, ExecProps>

export default function FetchTester<ResultProps = any, ExecProps = any>(
  props: FetchTesterProps<ResultProps, ExecProps>,
) {
  const func = useFetch({ url: props.url })

  return (
    <FetchingUi<ResultProps, ExecProps>
      {...props}
      onClick={(execProps = {}) => {
        return func.request({ ...(props?.payload || {}), ...execProps })
      }}
      loading={func.fetching}
      error={func.error}
      result={func.response}
    />
  )
}
