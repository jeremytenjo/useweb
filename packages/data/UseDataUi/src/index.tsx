import type React from 'react'
import type { UseDataReturn } from '@useweb/use-data'

type CommonProps<CommonPropsSchema> = {
  exec: any
  commonProps?: CommonPropsSchema
}

export type UseDataUiComponentProps<
  DataSchema,
  CommonPropsSchema extends object = any,
> = {
  data: CommonProps<CommonPropsSchema> & {
    data: DataSchema[]
    asyncFunctionVariable?: UseDataUiProps<DataSchema>['asyncFunctionVariable']
  }
  emptyData: CommonProps<CommonPropsSchema>
  loading: CommonProps<CommonPropsSchema>
  error: CommonProps<CommonPropsSchema> & { error: any }
}

export type UseDataUiProps<DataSchema> = {
  asyncFunctionVariable: UseDataReturn<DataSchema, any, any>
  data: React.ElementType<UseDataUiComponentProps<DataSchema>['data']>
  // show data component if emptyData is not provided
  emptyData?: React.ElementType<UseDataUiComponentProps<DataSchema>['emptyData']>
  loading: React.ElementType<UseDataUiComponentProps<DataSchema>['loading']>
  error: React.ElementType<UseDataUiComponentProps<DataSchema>['error']>
  commonProps?: any
  forceLoading?: boolean
}

export default function UseDataUi<DataSchema, CommonPropsSchema extends object = any>(
  props: UseDataUiProps<DataSchema>,
) {
  const commonPayload: CommonProps<CommonPropsSchema> = {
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
  if (props.forceLoading || props.asyncFunctionVariable?.get?.fetching) {
    return <props.loading {...commonPayload} />
  }

  // emptyData
  if (props.asyncFunctionVariable?.get?.dataIsEmpty && props.emptyData) {
    return <props.emptyData {...commonPayload} />
  }

  // data
  if (props.asyncFunctionVariable?.get?.data || !props.emptyData) {
    return (
      <props.data
        {...commonPayload}
        data={props.asyncFunctionVariable?.get?.data}
        asyncFunctionVariable={props.asyncFunctionVariable}
      />
    )
  }

  return null
}
