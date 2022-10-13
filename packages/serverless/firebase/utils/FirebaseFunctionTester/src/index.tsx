import React from 'react'
import FetchingUi, { type FetchingUiPropsOptional } from '@useweb/fetching-ui'
import useFirebaseFunction from '@useweb/firebase/useFirebaseFunction'

export type FirebaseFunctionTesterProps<ResultProps = any, ExecProps = any> = {
  functionName: string
  payload?: ExecProps
} & FetchingUiPropsOptional<ResultProps, ExecProps>

export default function FirebaseFunctionTester<ResultProps = any, ExecProps = any>({
  functionName,
  payload,
  component,
}: FirebaseFunctionTesterProps<ResultProps, ExecProps>) {
  const func = useFirebaseFunction({
    name: functionName,
  })

  return (
    <FetchingUi<ResultProps, ExecProps>
      onClick={(execProps = {}) =>
        func.exec(
          payload || execProps
            ? { data: { ...(payload || {}), ...execProps } }
            : undefined,
        )
      }
      loading={func.loading}
      error={func.error}
      result={func.result}
      component={component}
    />
  )
}
