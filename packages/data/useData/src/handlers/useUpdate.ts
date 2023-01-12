import { Object } from 'ts-toolbelt'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type UpdaterProps<DataSchema> = {
  updatedItem: DataSchema
  latestData: DataSchema[]
  payload?: DataSchema
}

export type ExecProps<DataSchema> = {
  id: string | number
  value: DataSchema
}

export type UpdateOptions<DataSchema> = {
  updater?: (data: UpdaterProps<DataSchema>) => any | Promise<any> | undefined
  onUpdate?: (props: { result: any }) => any
  onUpdateError?: (props: { error: any }) => any
  onUpdateLoading?: (props: { loading: boolean }) => any
  updaterPayload?: any
  idKey?: string
}

export type UpdateReturn<DataSchema> = Object.P.Update<
  UseAsyncReturn,
  ['exec'],
  (props: ExecProps<DataSchema>) => any
>

export default function useUpdate<DataSchema>(
  {
    data: allData = [],
    updateData,
    onChange = () => null,
  }: HandlerPayloadType<DataSchema, any>,
  {
    updater = () => null,
    onUpdate = () => null,
    onUpdateError = () => null,
    onUpdateLoading = () => null,
    idKey,
    updaterPayload = {},
  }: UpdateOptions<DataSchema> = {},
): UpdateReturn<DataSchema> {
  const fetcher = async ({
    id: dataId,
    value: updatedItem,
  }: ExecProps<DataSchema>): Promise<UpdaterProps<DataSchema>> => {
    const latestData = arrayDB.update<DataSchema>(allData, {
      data: updatedItem as any,
      id: dataId,
      idKey,
    })

    const returnData = { updatedItem, latestData, payload: updaterPayload }

    await updater(returnData)

    return returnData
  }

  const update = useAsync({
    fn: fetcher,
    onResult: (props: { result: UpdaterProps<DataSchema> }) => {
      updateData({ newData: props.result.latestData })
      onUpdate({ result: props.result })
      onChange({ latestData: props.result.latestData })
    },
    onLoading: (loading) => {
      onUpdateLoading(loading)
    },
    onError: (error) => {
      onUpdateError(error)
    },
  })

  return update
}
