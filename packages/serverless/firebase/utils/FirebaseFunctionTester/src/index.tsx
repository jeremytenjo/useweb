import React, { useEffect } from 'react'
import FetchingUi, { type FetchingUiProps } from '@useweb/fetching-ui'
import useFirebaseFunction, {
  type UseFirebaseFunctionProps,
} from '@useweb/firebase/useFirebaseFunction'

export type FirebaseFunctionTesterProps<ResultProps = any, ExecProps = any> = {
  functionName: string
  payload?: ExecProps
  autoExec?: boolean
  firebaseFunctionHookProps?: Partial<UseFirebaseFunctionProps>
} & FetchingUiProps<ResultProps, ExecProps>

export default function FirebaseFunctionTester<ResultProps = any, ExecProps = any>(
  props: FirebaseFunctionTesterProps<ResultProps, ExecProps>,
) {
  const payload = props?.payload || {}
  const { firebaseFunctionHookProps, ...fetchingUiProps } = props
  const func = useFirebaseFunction({
    name: props.functionName,
    ...(firebaseFunctionHookProps || {}),
  })

  useEffect(() => {
    if (props.autoExec) {
      func.exec({
        payload,
      })
    }
  }, [props.autoExec])

  return (
    <FetchingUi<ResultProps, ExecProps>
      {...fetchingUiProps}
      onClick={(execProps) => {
        return func.exec({
          payload: execProps || payload,
        })
      }}
      loading={func.loading}
      error={func.error}
      result={func.result}
    />
  )
}
