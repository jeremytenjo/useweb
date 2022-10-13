import React from 'react'
import useAsync, { type UseAsyncProps } from '@useweb/use-async'
import FetchingUi from '@useweb/fetching-ui'

export type AsyncTesterProps = UseAsyncProps & {
  component?: any
  loadingLabel?: string
  triggerLabel?: string
}

export default function AsyncTester<ResultProps = any, ExecProps = any>(
  props: AsyncTesterProps,
) {
  const func = useAsync(props)

  return (
    <FetchingUi<ResultProps, ExecProps>
      onClick={(execProps = {}) => func.exec(execProps)}
      loading={func.loading}
      error={func.error}
      result={func.result}
      component={props.component}
      loadingLabel={props.loadingLabel}
      triggerLabel={props.triggerLabel}
    />
  )
}
