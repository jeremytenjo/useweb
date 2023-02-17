import { Object } from 'ts-toolbelt'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB, { type AddTypes } from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type CreatorProps<DataSchema, CreatorPayloadProps = any> =
  | {
      // use to pass data to creator when creator forms the new newItem
      payload: CreatorPayloadProps
      latestData?: DataSchema[]
    }
  | {
      // past to creator function, use when adding a newItem manually
      newItem: DataSchema
      latestData?: DataSchema[]
    }

type FetcherReturn<DataSchema> = {
  createdItem: DataSchema
  latestData: DataSchema[]
}

export type ExecProps<DataSchema, CreatorPayloadProps> = {
  payload: CreatorPayloadProps
  newItem: DataSchema
}

export type CreateOptions<DataSchema, CreatorPayloadProps> = {
  creator?: (
    data: CreatorProps<DataSchema, CreatorPayloadProps>,
  ) =>
    | { newItem: DataSchema | undefined }
    | Promise<{ newItem: DataSchema | undefined } | undefined>
    | undefined

  onCreate?: (props: { result: CreatorProps<DataSchema, CreatorPayloadProps> }) => any
  onCreateError?: (props: { error: any }) => any
  onCreateLoading?: (props: { loading: boolean }) => any
  creatorPayload?: CreatorPayloadProps
  insertMethod?: 'push' | 'unshift'
  ifExists?: AddTypes['ifExists']
}

export type CreateReturn<DataSchema, CreatorPayloadProps> = Object.P.Update<
  UseAsyncReturn,
  ['exec'],
  (props: ExecProps<DataSchema, CreatorPayloadProps>) => any
>

export default function useCreate<DataSchema, CreatorPayloadProps extends object>(
  {
    updateData,
    data: allData = [],
    onChange = () => null,
  }: HandlerPayloadType<DataSchema, any, CreatorPayloadProps>,
  {
    creator,
    onCreate = () => null,
    onCreateError = () => null,
    onCreateLoading = () => null,
    insertMethod,
    ifExists,
    creatorPayload,
  }: CreateOptions<DataSchema, CreatorPayloadProps> = {},
): CreateReturn<DataSchema, CreatorPayloadProps> {
  const fetcher = async ({
    newItem,
    payload,
  }: ExecProps<DataSchema, CreatorPayloadProps>): Promise<FetcherReturn<DataSchema>> => {
    const createdItem = newItem
    let returnData = { createdItem, latestData: allData }

    if (creator) {
      // creator returns new item with id set by database
      const creatorRes = await creator({
        payload: {
          ...(payload || {}),
          ...(creatorPayload || {}),
        } as any,
        newItem,
        latestData: allData,
      })

      // if creator returns new newItem, add it to cache, if creator return nothing, add raw payload to cache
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
    onResult: (props: { result: CreatorProps<DataSchema, CreatorPayloadProps> }) => {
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
