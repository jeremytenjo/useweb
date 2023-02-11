import { Object } from 'ts-toolbelt'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB, { type AddTypes } from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type CreatorProps<DataSchema> = {
  value: DataSchema
  latestData?: DataSchema[]
  newItem?: DataSchema
}

type CreatorReturn<DataSchema> = {
  createdItem: DataSchema
  latestData: DataSchema[]
}

export type ExecProps<DataSchema> = {
  value: CreatorProps<DataSchema>['value']
}

export type CreateOptions<DataSchema> = {
  creator?: (
    data: CreatorProps<DataSchema>,
  ) =>
    | { newItem: CreatorProps<DataSchema>['newItem'] | undefined }
    | Promise<{ newItem: CreatorProps<DataSchema>['newItem'] | undefined } | undefined>
    | undefined

  onCreate?: (props: { result: CreatorProps<DataSchema> }) => any
  onCreateError?: (props: { error: any }) => any
  onCreateLoading?: (props: { loading: boolean }) => any
  creatorPayload?: object
  insertMethod?: 'push' | 'unshift'
  ifExists?: AddTypes['ifExists']
}

export type CreateReturn<DataSchema> = Object.P.Update<
  UseAsyncReturn,
  ['exec'],
  (props: ExecProps<DataSchema>) => any
>

export default function useCreate<DataSchema>(
  {
    updateData,
    data: allData = [],
    onChange = () => null,
  }: HandlerPayloadType<DataSchema, any>,
  {
    creator,
    onCreate = () => null,
    onCreateError = () => null,
    onCreateLoading = () => null,
    insertMethod,
    ifExists,
    creatorPayload = {},
  }: CreateOptions<DataSchema> = {},
): CreateReturn<DataSchema> {
  const fetcher = async ({
    value,
  }: ExecProps<DataSchema>): Promise<CreatorReturn<DataSchema>> => {
    const createdItem = value
    let returnData = { createdItem, latestData: allData }

    if (creator) {
      // creator returns new item with id set by database
      const creatorRes = await creator({
        value: {
          ...(value || {}),
          ...(creatorPayload || {}),
        } as any,
        latestData: allData,
      })

      // if creator returns new value, add it to cache, if creator return nothing, add raw payload to cache
      if (creatorRes && creatorRes.newItem) {
        const latestData = arrayDB.add(allData, {
          data: creatorRes.newItem,
          insertMethod,
          ifExists,
        })

        returnData = { createdItem: creatorRes.newItem, latestData }
      }
    } else {
      // if no creator, add raw payload to cache
      const latestData = arrayDB.add(allData, {
        data: createdItem,
        insertMethod,
        ifExists,
      })
      returnData = { createdItem, latestData }
    }

    return returnData
  }

  const create = useAsync({
    fn: fetcher,
    onResult: (props: { result: CreatorProps<DataSchema> }) => {
      updateData({ newData: props.result.latestData })
      onCreate({ result: props.result })
      onChange({ latestData: props.result.latestData })
    },
    onError: ({ error }) => {
      onCreateError(error)
    },
    onLoading: ({ loading }) => {
      onCreateLoading({ loading })
    },
  })

  return create
}
