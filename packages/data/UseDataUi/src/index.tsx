import React from 'react'
import { type UseDataReturn } from '@useweb/use-data'

export type UseDataUiComponentProps<DataSchema> = {
  data: { exec: any; data: DataSchema[] }
  emptyData: { exec: any; data: DataSchema[] }
  loading: { exec: any; loading: any }
  error: { exec: any; error: any }
}

export type UseDataUiProps<DataSchema> = {
  asyncFunctionVariable: UseDataReturn<DataSchema>
  data: React.ElementType
  emptyData: React.ElementType
  loading: React.ElementType
  error: React.ElementType
}

export default function UseDataUi<DataSchema>(props: UseDataUiProps<DataSchema>) {
  const commonPayload = {
    exec: props.asyncFunctionVariable.get.exec,
  }
  // loading
  if (props.asyncFunctionVariable.get.fetching) {
    return <props.loading {...commonPayload} />
  }

  // error
  if (props.asyncFunctionVariable.get.error) {
    return (
      <props.error {...commonPayload} error={props.asyncFunctionVariable.get.error} />
    )
  }

  // emptyData
  if (props.asyncFunctionVariable.get.dataIsEmpty) {
    return (
      <props.emptyData {...commonPayload} data={props.asyncFunctionVariable.get.data} />
    )
  }

  // data
  if (props.asyncFunctionVariable.get.data) {
    return <props.data {...commonPayload} data={props.asyncFunctionVariable.get.data} />
  }

  return null
}
