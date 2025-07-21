import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type RemoverProps<DataSchema, RemoverPayloadProps> = {
  removedItemId: ExecProps<RemoverPayloadProps>['id']
  latestData: DataSchema[]
  removedItem: DataSchema
  payload?: RemoverPayloadProps
}

type ExecProps<RemoverPayloadProps> = {
  id: string | number
  payload?: RemoverPayloadProps
}

export type RemoveOptions<DataSchema, RemoverPayloadProps> = {
  remover?: (
    data: RemoverProps<DataSchema, RemoverPayloadProps>,
  ) => any | Promise<any> | undefined
  onRemove?: (props: {
    result: RemoverProps<DataSchema, RemoverPayloadProps>
    dataId: string
  }) => any
  onRemoveError?: (props: { error: any }) => any
  onRemoveLoading?: (props: { loading: boolean }) => any
  removerPayload?: RemoverPayloadProps
}

export type RemoveReturn<RemoverPayloadProps> = Omit<UseAsyncReturn, 'exec'> & {
  exec: (props: ExecProps<RemoverPayloadProps>) => ReturnType<UseAsyncReturn['exec']>
}

export default function useRemove<DataSchema, RemoverPayloadProps>(
  {
    updateData,
    onChange = () => {
      return null
    },
    idKey,
    id,
    getLatestData,
  }: HandlerPayloadType<DataSchema, any, any>,
  {
    remover = () => {
      return null
    },
    onRemove = () => {
      return null
    },
    onRemoveError = () => {
      return null
    },
    onRemoveLoading = () => {
      return null
    },
    removerPayload: defaultRemoverPayload,
  }: RemoveOptions<DataSchema, RemoverPayloadProps> = {},
): RemoveReturn<RemoverPayloadProps> {
  const fetcher = async ({
    id: removedItemId,
    payload: dynamicPayload,
  }: ExecProps<RemoverPayloadProps>): Promise<
    RemoverProps<DataSchema, RemoverPayloadProps>
  > => {
    if (!removedItemId) {
      throw new Error('missing id from remove exec')
    }
    const { latestData } = getLatestData()
    const removedItem = latestData.find((item) => {
      return item[idKey] === removedItemId
    })

    const payload = {
      ...(dynamicPayload || ({} as RemoverPayloadProps)),
      ...(defaultRemoverPayload || ({} as RemoverPayloadProps)),
    }

    await remover({
      removedItemId,
      payload,
      latestData,
      removedItem,
    })

    const updatedData = arrayDB.remove<DataSchema>(latestData, {
      id: removedItemId,
      idKey,
    })

    const returnData = { removedItemId, latestData: updatedData, payload, removedItem }

    return returnData
  }

  const remove = useAsync({
    fn: fetcher,
    onResult: (props: { result: RemoverProps<DataSchema, RemoverPayloadProps> }) => {
      updateData({ newData: props.result.latestData })
      onRemove({ result: props.result, dataId: id })
      onChange({ latestData: props.result.latestData })
    },
    onError: ({ error }) => {
      onRemoveError({ error })
    },
    onLoading: ({ loading }) => {
      onRemoveLoading({ loading })
    },
  })

  return remove
}
