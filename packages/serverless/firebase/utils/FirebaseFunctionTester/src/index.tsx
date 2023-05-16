import React from 'react'
import FetchingUi, { type FetchingUiProps } from '@useweb/fetching-ui'
import useFirebaseFunction, {
  type UseFirebaseFunctionProps,
} from '@useweb/firebase/useFirebaseFunction'

export type FirebaseFunctionTesterProps<ResultProps = any, ExecProps = any> = {
  functionName: string
  payload?: ExecProps
  UseFirebaseFunctionProps?: Omit<UseFirebaseFunctionProps, 'name'>
} & FetchingUiProps<ResultProps, ExecProps>

export default function FirebaseFunctionTester<ResultProps = any, ExecProps = any>(
  props: FirebaseFunctionTesterProps<ResultProps, ExecProps>,
) {
  const { UseFirebaseFunctionProps, ...fetchingUiProps } = props || {}

  const func = useFirebaseFunction({
    ...(UseFirebaseFunctionProps || {}),
    UseAsyncProps: {
      autoExec: true,
      ...(UseFirebaseFunctionProps?.UseAsyncProps || {}),
    },
    name: props.functionName,
  })

  return (
    <FetchingUi<ResultProps, ExecProps>
      {...fetchingUiProps}
      onClick={(execProps = {}) =>
        func.exec({
          payload:
            props?.payload || execProps
              ? { data: { ...(props?.payload || {}), ...execProps } }
              : undefined,
        })
      }
      loading={func.loading}
      error={func.error}
      result={func.result}
    />
  )
}
