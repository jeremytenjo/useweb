import arrayDB from '@useweb/array-db'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'

import type { HandlerPayloadType } from '..'

export type UpdaterProps<DataSchema, UpdaterPayloadProps> = {
  // alaways return full item in value, eg {...item, name: 'hello'}
  value: DataSchema
  payload?: UpdaterPayloadProps
}

export type UpdaterReturn<DataSchema> =
  | {
      updatedItem: DataSchema
      replaceIdWith?: string
    }
  | undefined

type FetcherReturn<DataSchema, UpdaterPayloadProps> = {
  updatedItem: DataSchema
  latestData: DataSchema[]
  payload?: UpdaterPayloadProps
}

export type UpdateOptions<DataSchema, UpdaterPayloadProps> = {
  updater?: (
    data: UpdaterProps<DataSchema, UpdaterPayloadProps>,
  ) => Promise<UpdaterReturn<DataSchema>>
  onUpdate?: (props: {
    result: FetcherReturn<DataSchema, UpdaterPayloadProps>
    dataId: string
  }) => any
  onUpdateError?: (props: { error: any }) => any
  onUpdateLoading?: (props: { loading: boolean }) => any
  updaterPayload?: UpdaterPayloadProps
  onUpdateStart?: () => any
}

export type UpdateReturn<DataSchema, UpdaterPayloadProps> = Omit<
  UseAsyncReturn,
  'exec'
> & {
  exec: (
    props: UpdaterProps<DataSchema, UpdaterPayloadProps>,
  ) => ReturnType<
    UseAsyncReturn<
      UpdaterPayloadProps,
      FetcherReturn<DataSchema, UpdaterPayloadProps>
    >['exec']
  >
}

export default function useUpdate<DataSchema, UpdaterPayloadProps>(
  {
    updateData,
    onChange = () => {
      return null
    },
    idKey,
    getLatestData,
    id,
  }: HandlerPayloadType<DataSchema, any, any>,
  {
    updater,
    onUpdate = () => {
      return null
    },
    onUpdateError = () => {
      return null
    },
    onUpdateLoading = () => {
      return null
    },
    updaterPayload: defaultUpdaterPayload,
    onUpdateStart,
  }: UpdateOptions<DataSchema, UpdaterPayloadProps> = {},
): UpdateReturn<DataSchema, UpdaterPayloadProps> {
  const fetcher = async ({
    value: updatedItem,
    payload: dynamicPayload,
  }: UpdaterProps<DataSchema, UpdaterPayloadProps>): Promise<
    FetcherReturn<DataSchema, UpdaterPayloadProps>
  > => {
    if (!updatedItem[idKey]) {
      throw new Error(
        `Missing id from idKey ${idKey} value ${JSON.stringify(updatedItem)}`,
      )
    }

    const { latestData, dataId } = getLatestData()

    if (!Array.isArray(latestData)) {
      throw new Error(
        `latestData is undefined for key ${dataId} . Only update when data is available`,
      )
    }

    const payload = {
      ...(defaultUpdaterPayload || ({} as UpdaterPayloadProps)),
      ...(dynamicPayload || ({} as UpdaterPayloadProps)),
    }

    onUpdateStart && onUpdateStart()

    let finalUpdatedItem = updatedItem
    let replaceIdWith: undefined | string = undefined

    if (updater) {
      const updaterRes = await updater({
        value: updatedItem,
        payload,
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

    const updatedData = arrayDB.update<DataSchema>(latestData, {
      data: finalUpdatedItem,
      id,
      idKey,
      replaceIdWith,
    })

    const returnData = {
      updatedItem: finalUpdatedItem,
      latestData: updatedData,
      payload,
    }

    return returnData
  }

  const update = useAsync<any, FetcherReturn<DataSchema, UpdaterPayloadProps>>({
    fn: fetcher,
    onResult: (props: { result: FetcherReturn<DataSchema, UpdaterPayloadProps> }) => {
      updateData({ newData: props.result.latestData })
      onUpdate({ result: props.result, dataId: id })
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
