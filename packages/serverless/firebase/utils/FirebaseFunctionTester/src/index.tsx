import React, { useEffect } from 'react'
import FetchingUi, { type FetchingUiProps } from '@useweb/fetching-ui'
import useFirebaseFunction from '@useweb/firebase/useFirebaseFunction'

export type FirebaseFunctionTesterProps<ResultProps = any, ExecProps = any> = {
  functionName: string
  payload?: ExecProps
  autoExec?: boolean
} & FetchingUiProps<ResultProps, ExecProps>

export default function FirebaseFunctionTester<ResultProps = any, ExecProps = any>(
  props: FirebaseFunctionTesterProps<ResultProps, ExecProps>,
) {
  const payload = props?.payload || {}
  const func = useFirebaseFunction({
    name: props.functionName,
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
      {...props}
      onClick={(execProps) =>
        func.exec({
          payload: execProps || payload,
        })
      }
      loading={func.loading}
      error={func.error}
      result={func.result}
    />
  )
}
