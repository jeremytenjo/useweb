import React, { useEffect } from 'react'
import useAsync, { type UseAsyncProps } from '@useweb/use-async'
import FetchingUi, { type FetchingUiProps } from '@useweb/fetching-ui'

export type AsyncTesterProps<ResultProps = any, ExecProps = any> = UseAsyncProps &
  FetchingUiProps<ResultProps, ExecProps>

export default function AsyncTester<ResultProps = any, ExecProps = any>(
  props: AsyncTesterProps<ResultProps, ExecProps>,
) {
  const func = useAsync(props)

  useEffect(() => {
    if (func.result) {
      console.log('result', func.result)
    }
  }, [func.result])

  return (
    <FetchingUi<ResultProps, ExecProps>
      {...props}
      onClick={(execProps = {}) => {
        return func.exec(execProps)
      }}
      loading={func.loading}
      error={func.error}
      result={func.result}
      func={func}
    />
  )
}
