import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB, { type AddTypes } from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type CreatorProps<DataSchema, CreatorPayloadProps = any> = {
  // past to creator function, use when adding a newItem manually
  newItem?: DataSchema
  // use to pass data to creator when creator forms the new newItem
  creatorPayload?: CreatorPayloadProps
  latestData?: DataSchema[]
}

type FetcherReturn<DataSchema> = {
  createdItem: DataSchema
  latestData: DataSchema[]
}

export type CreateOptions<DataSchema, CreatorPayloadProps> = {
  creator?: (
    data: CreatorProps<DataSchema, CreatorPayloadProps>,
  ) => { newItem: DataSchema } | Promise<{ newItem: DataSchema }>

  onCreate?: (props: { result: FetcherReturn<DataSchema> }) => any
  onCreateError?: (props: { error: any }) => any
  onCreateLoading?: (props: { loading: boolean }) => any
  creatorPayload?: CreatorPayloadProps
  insertMethod?: 'push' | 'unshift'
  ifExists?: AddTypes['ifExists']
}

export type CreateReturn<DataSchema, CreatorPayloadProps> = Omit<
  UseAsyncReturn,
  'exec'
> & {
  exec: (props: CreatorProps<DataSchema, CreatorPayloadProps>) => any
}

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
  const fetcher = async (
    props: CreatorProps<DataSchema, CreatorPayloadProps>,
  ): Promise<FetcherReturn<DataSchema>> => {
    const createdItem = props.newItem as DataSchema
    let returnData = { createdItem, latestData: allData }

    if (creator) {
      // creator returns new item with id set by database
      const creatorRes = await creator({
        creatorPayload: {
          ...(props.creatorPayload || {}),
          ...(creatorPayload || ({} as CreatorPayloadProps)),
        },
        newItem: props.newItem,
        latestData: allData,
      })

      if (!creatorRes?.newItem) {
        throw new Error('Creator must return a newItem value')
      }

      // if creator returns new newItem, add it to cache, if creator return nothing, add raw creatorPayload to cache
      if (creatorRes && creatorRes?.newItem) {
        const latestData = arrayDB.add(allData, {
          data: creatorRes.newItem,
          insertMethod,
          ifExists,
        })

        returnData = { createdItem: creatorRes.newItem, latestData }
      }
    } else {
      if (!createdItem) {
        throw new Error('newItem prop missing')
      }

      // if no creator, add raw creatorPayload to cache
      const latestData = arrayDB.add(allData, {
        data: createdItem,
        insertMethod,
        ifExists,
      })

      returnData = { createdItem, latestData }
    }

    if (!returnData.createdItem) {
      throw new Error('newItem prop missing')
    }

    return returnData
  }

  const create = useAsync({
    fn: fetcher,
    onResult: (props: { result: FetcherReturn<DataSchema> }) => {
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
