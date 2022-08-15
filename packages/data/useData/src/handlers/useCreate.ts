import { Object } from 'ts-toolbelt'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB, { type AddTypes } from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

type Creator = {
  value: {
    [key: string]: any
  }
  latestData: object[]
  newItem?: any
}

type CreatorReturn = {
  createdItem: {
    [key: string]: any
  }
  latestData: object[]
}

export type ExecProps = {
  value: Creator['value']
}

export type CreateOptions = {
  creator?: (
    data: Creator,
  ) =>
    | { newItem: Creator['newItem'] | undefined }
    | Promise<{ newItem: Creator['newItem'] | undefined } | undefined>
    | undefined

  onCreate?: (result: any) => any
  onCreateError?: (error: any) => any
  onCreateLoading?: (loading: boolean) => any
  creatorPayload?: object
  insertMethod?: 'push' | 'unshift'
  ifExists?: AddTypes['ifExists']
}

export type CreateReturn = Object.P.Update<
  UseAsyncReturn,
  ['exec'],
  (props: ExecProps) => any
>

export default function useCreate(
  { updateData, data: allData = [], onChange = () => null }: HandlerPayloadType,
  {
    creator,
    onCreate = () => null,
    onCreateError = () => null,
    onCreateLoading = () => null,
    insertMethod,
    ifExists,
    creatorPayload = {},
  }: CreateOptions = {},
): CreateReturn {
  const fetcher = async ({ value }: ExecProps): Promise<CreatorReturn> => {
    const createdItem = value
    let returnData = { createdItem, latestData: allData }

    if (creator) {
      // creator returns new item with id set by database
      const creatorRes = await creator({
        value: {
          ...(value || {}),
          ...(creatorPayload || {}),
        },
        latestData: allData,
      })

      // if creator returns new value, add it to cache
      if (creatorRes && creatorRes.newItem) {
        const latestData = arrayDB.add(allData, {
          data: creatorRes.newItem,
          insertMethod,
          ifExists,
        })

        returnData = { createdItem: creatorRes.newItem, latestData }
        // if creator doese not return new value, add raw payload to cache
      } else {
        const latestData = arrayDB.add(allData, {
          data: createdItem,
          insertMethod,
          ifExists,
        })
        returnData = { createdItem, latestData }
      }
      // if no creator, add raw payload to cache
    } else {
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
    onResult: (result) => {
      updateData(result.latestData)
      onCreate(result)
      onChange(result.latestData)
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
