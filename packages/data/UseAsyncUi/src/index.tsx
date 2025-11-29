import type React from 'react'
import type { UseAsyncReturn } from '@useweb/use-async'

type CommonProps = {
  exec: any
  commonProps?: object
}

export type UseAsyncUiComponentProps<ResultSchema> = {
  result: CommonProps & { result: ResultSchema }
  loading: CommonProps
  error: CommonProps & { error: any }
}

export type UseAsyncUiProps<ExecPayload, ResultSchema> = {
  asyncFunctionVariable: UseAsyncReturn<ExecPayload, ResultSchema>
  result: React.FunctionComponent<UseAsyncUiComponentProps<ResultSchema>['result']>
  loading: React.FunctionComponent<UseAsyncUiComponentProps<ResultSchema>['loading']>
  error: React.FunctionComponent<UseAsyncUiComponentProps<ResultSchema>['error']>
  commonProps?: object
}

export default function UseAsyncUi<ExecPayload, ResultSchema>(
  props: UseAsyncUiProps<ExecPayload, ResultSchema>,
) {
  const commonPayload: CommonProps = {
    exec: props.asyncFunctionVariable.exec,
    commonProps: props.commonProps || {},
  }

  // error
  if (props.asyncFunctionVariable.error) {
    return <props.error {...commonPayload} error={props.asyncFunctionVariable.error} />
  }

  // loading
  if (props.asyncFunctionVariable.loading) {
    return <props.loading {...commonPayload} />
  }

  // result
  if (props.asyncFunctionVariable.result) {
    return <props.result {...commonPayload} result={props.asyncFunctionVariable.result} />
  }

  return null
}
