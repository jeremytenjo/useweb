import { Object } from 'ts-toolbelt'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type UpdaterReturn<DataSchema> = {
  updatedItem: DataSchema
  latestData: DataSchema[]
  payload?: DataSchema
}

export type UpdaterProps<DataSchema> = {
  id: string | number
  value: DataSchema
}

export type UpdateOptions<DataSchema> = {
  updater?: (
    data: UpdaterProps<DataSchema>,
  ) => DataSchema | Promise<DataSchema> | DataSchema
  onUpdate?: (props: { result: any }) => any
  onUpdateError?: (props: { error: any }) => any
  onUpdateLoading?: (props: { loading: boolean }) => any
  updaterPayload?: any
  idKey?: string
}

export type UpdateReturn<DataSchema> = Object.P.Update<
  UseAsyncReturn,
  ['exec'],
  (props: UpdaterProps<DataSchema>) => any
>

export default function useUpdate<DataSchema>(
  {
    data: allData = [],
    updateData,
    onChange = () => null,
  }: HandlerPayloadType<DataSchema, any>,
  {
    updater,
    onUpdate = () => null,
    onUpdateError = () => null,
    onUpdateLoading = () => null,
    idKey = 'id',
    updaterPayload = {},
  }: UpdateOptions<DataSchema> = {},
): UpdateReturn<DataSchema> {
  const fetcher = async ({
    id: dataId,
    value: updatedItem,
  }: UpdaterProps<DataSchema>): Promise<UpdaterReturn<DataSchema>> => {
    let finalUpdatedItem = updatedItem

    if (updater) {
      finalUpdatedItem = await updater({
        id: dataId,
        value: updatedItem,
      })
    }

    const id = finalUpdatedItem?.[idKey]

    if (!id) {
      throw new Error(
        `Missing id from idKey ${idKey} value ${JSON.stringify(finalUpdatedItem)}`,
      )
    }

    const latestData = arrayDB.update<DataSchema>(allData, {
      data: finalUpdatedItem,
      id,
      idKey,
    })

    const returnData = {
      updatedItem: finalUpdatedItem,
      latestData,
      payload: updaterPayload,
    }

    return returnData
  }

  const update = useAsync({
    fn: fetcher,
    onResult: (props: { result: UpdaterReturn<DataSchema> }) => {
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
