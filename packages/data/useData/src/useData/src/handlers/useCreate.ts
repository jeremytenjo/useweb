import arrayDB, { type AddTypes } from '@useweb/array-db'
import type { UseAsyncOnErrorProps, UseAsyncOnLoadingProps } from '@useweb/use-async'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'

import type { HandlerPayloadType } from '..'

export type CreatorProps<DataSchema, CreatorPayloadProps> = {
  // past to creator function, use when adding a newItem manually
  newItem?: DataSchema
  // use to pass data to creator when creator forms the new newItem
  payload?: CreatorPayloadProps
  latestData?: DataSchema[]
  onlyAddLocally?: boolean
}

type FetcherReturn<DataSchema, CreatorPayloadProps, CreatorReturnExtraData> = {
  createdItem: DataSchema
  latestData: DataSchema[]
  payload: CreatorPayloadProps | undefined
  extaData: CreatorReturnExtraData | undefined
}

export type CreateOptions<DataSchema, CreatorPayloadProps, CreatorReturnExtraData> = {
  creator?: (
    data: CreatorProps<DataSchema, CreatorPayloadProps>,
  ) =>
    | { newItem: DataSchema; extraData?: CreatorReturnExtraData }
    | Promise<{ newItem: DataSchema; extraData?: CreatorReturnExtraData }>

  onCreate?: (props: {
    result: FetcherReturn<DataSchema, CreatorPayloadProps, CreatorReturnExtraData>
    dataId: string
  }) => any
  onCreateError?: (props: UseAsyncOnErrorProps<CreatorPayloadProps>) => any
  onCreateLoading?: (props: UseAsyncOnLoadingProps) => any
  creatorPayload?: CreatorPayloadProps
  insertMethod?: 'push' | 'unshift'
  ifExists?: AddTypes['ifExists']
}

export type CreateReturn<DataSchema, CreatorPayloadProps, CreatorReturnExtraData> = Omit<
  UseAsyncReturn,
  'exec'
> & {
  exec: (
    props: CreatorProps<DataSchema, CreatorPayloadProps>,
  ) => ReturnType<
    UseAsyncReturn<
      CreatorPayloadProps,
      FetcherReturn<DataSchema, CreatorPayloadProps, CreatorReturnExtraData>
    >['exec']
  >
}

export default function useCreate<
  DataSchema,
  CreatorPayloadProps extends object,
  CreatorReturnExtraData,
>(
  {
    updateData,
    onChange = () => {
      return null
    },
    getLatestData,
    id,
  }: HandlerPayloadType<DataSchema, any, CreatorPayloadProps>,
  {
    creator,
    onCreate = () => {
      return null
    },
    onCreateError = () => {
      return null
    },
    onCreateLoading = () => {
      return null
    },
    insertMethod,
    ifExists,
    creatorPayload,
  }: CreateOptions<DataSchema, CreatorPayloadProps, CreatorReturnExtraData> = {},
): CreateReturn<DataSchema, CreatorPayloadProps, CreatorReturnExtraData> {
  const fetcher = async (
    props: CreatorProps<DataSchema, CreatorPayloadProps>,
  ): Promise<FetcherReturn<DataSchema, CreatorPayloadProps, CreatorReturnExtraData>> => {
    const createdItem = props.newItem as DataSchema
    const { latestData } = getLatestData()
    let returnData = { createdItem, latestData, extaData: undefined }

    // if onlyAddLocally, do not call creator, just add to cache
    if (props.onlyAddLocally) {
      const updatedData = arrayDB.add(latestData, {
        data: createdItem,
        insertMethod,
        ifExists,
      })

      return {
        createdItem,
        latestData: updatedData,
        payload: props.payload,
        extaData: undefined,
      }
    }

    if (creator) {
      // creator returns new item with id set by database
      const creatorRes = await creator({
        payload: {
          ...(props.payload || {}),
          ...(creatorPayload || ({} as CreatorPayloadProps)),
        },
        newItem: props.newItem,
        latestData,
      })

      if (!creatorRes?.newItem) {
        throw new Error('Creator must return a newItem value')
      }

      // if creator returns new newItem, add it to cache, if creator return nothing, add raw creatorPayload to cache
      if (creatorRes && creatorRes?.newItem) {
        const updatedData = arrayDB.add(latestData, {
          data: creatorRes.newItem,
          insertMethod,
          ifExists,
        })

        returnData = {
          createdItem: creatorRes.newItem,
          latestData: updatedData,
          extaData: creatorRes?.extraData,
        }
      }
    } else {
      if (!createdItem) {
        throw new Error('newItem prop missing')
      }

      // if no creator, add raw creatorPayload to cache
      const updatedData = arrayDB.add(latestData, {
        data: createdItem,
        insertMethod,
        ifExists,
      })

      returnData = { createdItem, latestData: updatedData, extaData: undefined }
    }

    if (!returnData.createdItem) {
      throw new Error('newItem prop missing')
    }

    return { ...returnData, payload: props.payload }
  }

  const create = useAsync<
    CreatorPayloadProps,
    FetcherReturn<DataSchema, CreatorPayloadProps, CreatorReturnExtraData>
  >({
    fn: fetcher,
    onResult: (props: {
      result: FetcherReturn<DataSchema, CreatorPayloadProps, CreatorReturnExtraData>
    }) => {
      updateData({ newData: props.result.latestData })
      onCreate({ result: props.result, dataId: id })
      onChange({ latestData: props.result.latestData })
    },
    onError: (error) => {
      onCreateError(error)
    },
    onLoading: (loading) => {
      onCreateLoading(loading)
    },
  })

  return create
}
