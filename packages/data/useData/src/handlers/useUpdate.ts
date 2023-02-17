import { Object } from 'ts-toolbelt'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type UpdaterProps<DataSchema> = {
  value: DataSchema
}

export type UpdaterReturn<DataSchema> =
  | {
      updatedItem: DataSchema
      replaceIdWith?: string
    }
  | undefined

type FetcherReturn<DataSchema> = {
  updatedItem: DataSchema
  latestData: DataSchema[]
  payload?: DataSchema
}

export type UpdateOptions<DataSchema> = {
  updater?: (data: UpdaterProps<DataSchema>) => Promise<UpdaterReturn<DataSchema>>
  onUpdate?: (props: { result: FetcherReturn<DataSchema> }) => any
  onUpdateError?: (props: { error: any }) => any
  onUpdateLoading?: (props: { loading: boolean }) => any
  updaterPayload?: any
  onUpdateStart?: () => any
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
    idKey,
  }: HandlerPayloadType<DataSchema, any, any>,
  {
    updater,
    onUpdate = () => null,
    onUpdateError = () => null,
    onUpdateLoading = () => null,
    updaterPayload = {},
    onUpdateStart,
  }: UpdateOptions<DataSchema> = {},
): UpdateReturn<DataSchema> {
  const fetcher = async ({
    value: updatedItem,
  }: UpdaterProps<DataSchema>): Promise<FetcherReturn<DataSchema>> => {
    if (!updatedItem[idKey]) {
      throw new Error(
        `Missing id from idKey ${idKey} value ${JSON.stringify(updatedItem)}`,
      )
    }

    onUpdateStart && onUpdateStart()

    let finalUpdatedItem = updatedItem
    let replaceIdWith: undefined | string = undefined

    if (updater) {
      const updaterRes = await updater({
        value: updatedItem,
      })

      if (updaterRes?.updatedItem) {
        finalUpdatedItem = updaterRes.updatedItem
      }

      if (updaterRes?.replaceIdWith) {
        replaceIdWith = updaterRes.replaceIdWith
      }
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
      replaceIdWith,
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
    onResult: (props: { result: FetcherReturn<DataSchema> }) => {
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
