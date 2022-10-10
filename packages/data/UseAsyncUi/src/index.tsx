import React from 'react'
import { type UseAsyncReturn } from '@useweb/use-async'

type CommonProps = {
  exec: any
  commonProps?: object
}

export type UseAsyncUiComponentProps<ResultSchema> = {
  result: CommonProps & { result: ResultSchema | unknown }
  loading: CommonProps
  error: CommonProps & { error: any }
}

export type UseAsyncUiProps<ResultSchema, ExecPayload> = {
  asyncFunctionVariable: UseAsyncReturn<ResultSchema, ExecPayload>
  result: React.ElementType<UseAsyncUiComponentProps<ResultSchema>['result']>
  loading: React.ElementType<UseAsyncUiComponentProps<ResultSchema>['loading']>
  error: React.ElementType<UseAsyncUiComponentProps<ResultSchema>['error']>
  commonProps?: object
}

export default function UseAsyncUi<ResultSchema, ExecPayload>(
  props: UseAsyncUiProps<ResultSchema, ExecPayload>,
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
