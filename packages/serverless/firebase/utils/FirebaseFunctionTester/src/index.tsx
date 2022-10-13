import React from 'react'
import FetchingUi from '@useweb/fetching-ui'
import useFirebaseFunction from '@useweb/firebase/useFirebaseFunction'

export type FirebaseFunctionTesterProps<ExecProps = any> = {
  functionName: string
  payload?: ExecProps
  component?: any
}

export default function FirebaseFunctionTester<ResultProps = any, ExecProps = any>({
  functionName,
  payload,
  component,
}: FirebaseFunctionTesterProps<ExecProps>) {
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
