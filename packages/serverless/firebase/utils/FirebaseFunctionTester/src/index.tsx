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
  const func = useFirebaseFunction({
    name: props.functionName,
  })

  useEffect(() => {
    if (props.autoExec !== undefined) {
      // if autoExec is defined, use it
      if (props.autoExec)
        func.exec({
          payload: props.payload ? { data: { ...(props?.payload || {}) } } : undefined,
        })
    } else {
      // default to autoExec
      func.exec({
        payload: props.payload ? { data: { ...(props?.payload || {}) } } : undefined,
      })
    }
  }, [props.autoExec])

  return (
    <FetchingUi<ResultProps, ExecProps>
      {...props}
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
