import React from 'react'
import { type UseDataReturn } from '@useweb/use-data'

type CommonProps<DataSchema> = {
  asyncFunctionVariable: UseDataUiProps<DataSchema>['asyncFunctionVariable']
  exec: any
  commonProps?: object
}

export type UseDataUiComponentProps<DataSchema> = {
  data: CommonProps<DataSchema> & { data: DataSchema[] }
  emptyData: CommonProps<DataSchema>
  loading: CommonProps<DataSchema>
  error: CommonProps<DataSchema> & { error: any }
}

export type UseDataUiProps<DataSchema> = {
  asyncFunctionVariable: UseDataReturn<DataSchema, any, any>
  data: React.ElementType<UseDataUiComponentProps<DataSchema>['data']>
  emptyData: React.ElementType<UseDataUiComponentProps<DataSchema>['emptyData']>
  loading: React.ElementType<UseDataUiComponentProps<DataSchema>['loading']>
  error: React.ElementType<UseDataUiComponentProps<DataSchema>['error']>
  commonProps?: object
}

export default function UseDataUi<DataSchema>(props: UseDataUiProps<DataSchema>) {
  const commonPayload: CommonProps<DataSchema> = {
    asyncFunctionVariable: props.asyncFunctionVariable,
    exec: props.asyncFunctionVariable?.get?.exec,
    commonProps: props.commonProps || {},
  }

  // error
  if (props.asyncFunctionVariable?.get?.error) {
    return (
      <props.error {...commonPayload} error={props.asyncFunctionVariable?.get?.error} />
    )
  }

  // loading
  if (props.asyncFunctionVariable?.get?.fetching) {
    return <props.loading {...commonPayload} />
  }

  // emptyData
  if (props.asyncFunctionVariable?.get?.dataIsEmpty) {
    return <props.emptyData {...commonPayload} />
  }

  // data
  if (props.asyncFunctionVariable?.get?.data) {
    return <props.data {...commonPayload} data={props.asyncFunctionVariable?.get?.data} />
  }

  return null
}
