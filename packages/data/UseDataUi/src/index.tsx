import React from 'react'
import { type UseDataReturn } from '@useweb/use-data'

export type UseDataUiComponentProps<DataSchema> = {
  data: { exec: any; data: DataSchema[] }
  emptyData: { exec: any }
  loading: { exec: any }
  error: { exec: any; error: any }
}

export type UseDataUiProps<DataSchema> = {
  asyncFunctionVariable: UseDataReturn<DataSchema>
  data: React.ElementType<UseDataUiComponentProps<DataSchema>['data']>
  emptyData: React.ElementType<UseDataUiComponentProps<DataSchema>['emptyData']>
  loading: React.ElementType<UseDataUiComponentProps<DataSchema>['loading']>
  error: React.ElementType<UseDataUiComponentProps<DataSchema>['error']>
}

export default function UseDataUi<DataSchema>(props: UseDataUiProps<DataSchema>) {
  const commonPayload = {
    exec: props.asyncFunctionVariable.get.exec,
  }

  // error
  if (props.asyncFunctionVariable.get.error) {
    return (
      <props.error {...commonPayload} error={props.asyncFunctionVariable.get.error} />
    )
  }

  // loading
  if (props.asyncFunctionVariable.get.fetching) {
    return <props.loading {...commonPayload} />
  }

  // emptyData
  if (props.asyncFunctionVariable.get.dataIsEmpty) {
    return <props.emptyData {...commonPayload} />
  }

  // data
  if (props.asyncFunctionVariable.get.data) {
    return <props.data {...commonPayload} data={props.asyncFunctionVariable.get.data} />
  }

  return null
}
