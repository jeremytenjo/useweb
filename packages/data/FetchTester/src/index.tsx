import React from 'react'
import useFetch, { type RequestProps } from '@useweb/use-fetch'
import FetchingUi from '@useweb/fetching-ui'

export type FetchTesterProps = { url: string; payload?: RequestProps; component?: any }

export default function FetchTester<ResultProps = any, ExecProps = any>({
  url,
  payload,
  component,
}: FetchTesterProps) {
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
