import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type RemoverProps<DataSchema> = {
  removedItemId: ExecProps['id']
  latestData: DataSchema[]
  payload?: any
}

type ExecProps = {
  id: string | number
}

export type RemoveOptions<DataSchema> = {
  remover?: (data: RemoverProps<DataSchema>) => any | Promise<any> | undefined
  onRemove?: (props: { result: RemoverProps<DataSchema> }) => any
  onRemoveError?: (props: { error: any }) => any
  onRemoveLoading?: (props: { loading: boolean }) => any
  removerPayload?: object
}

export type RemoveReturn = Omit<UseAsyncReturn, 'exec'> & {
  exec: (props: ExecProps) => any
}

export default function useRemove<DataSchema>(
  {
    data = [],
    updateData,
    onChange = () => null,
    idKey,
  }: HandlerPayloadType<DataSchema, any, any>,
  {
    remover = () => null,
    onRemove = () => null,
    onRemoveError = () => null,
    onRemoveLoading = () => null,
    removerPayload = {},
  }: RemoveOptions<DataSchema> = {},
): RemoveReturn {
  const fetcher = async ({
    id: removedItemId,
  }: ExecProps): Promise<RemoverProps<DataSchema>> => {
    if (!removedItemId) {
      throw new Error('missing id from remove exec')
    }

    await remover({ removedItemId, payload: removerPayload, latestData: data })

    const latestData = arrayDB.remove<DataSchema>(data, {
      id: removedItemId,
      idKey,
    })

    const returnData = { removedItemId, latestData, payload: removerPayload }

    return returnData
  }

  const remove = useAsync({
    fn: fetcher,
    onResult: (props: { result: RemoverProps<DataSchema> }) => {
      updateData({ newData: props.result.latestData })
      onRemove({ result: props.result })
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
