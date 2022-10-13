import React from 'react'
import useFetch, { type RequestProps } from '@useweb/use-fetch'
import FetchingUi, { type FetchingUiPropsOptional } from '@useweb/fetching-ui'

export type FetchTesterProps<ResultProps = any, ExecProps = any> = {
  url: string
  payload?: RequestProps
} & FetchingUiPropsOptional<ResultProps, ExecProps>

export default function FetchTester<ResultProps = any, ExecProps = any>({
  url,
  payload,
  component,
}: FetchTesterProps<ResultProps, ExecProps>) {
  const func = useFetch({ url })

  return (
    <FetchingUi<ResultProps, ExecProps>
      onClick={(execProps = {}) => func.request({ ...payload, ...execProps })}
      loading={func.fetching}
      error={func.error}
      result={func.response}
      component={component}
    />
  )
}
