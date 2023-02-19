import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type RemoverProps<DataSchema, RemoverPayloadProps> = {
  removedItemId: ExecProps<RemoverPayloadProps>['id']
  latestData: DataSchema[]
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
  onRemove?: (props: { result: RemoverProps<DataSchema, RemoverPayloadProps> }) => any
  onRemoveError?: (props: { error: any }) => any
  onRemoveLoading?: (props: { loading: boolean }) => any
  payload?: RemoverPayloadProps
}

export type RemoveReturn<RemoverPayloadProps> = Omit<UseAsyncReturn, 'exec'> & {
  exec: (props: ExecProps<RemoverPayloadProps>) => any
}

export default function useRemove<DataSchema, RemoverPayloadProps>(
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
    payload: defaultRemoverPayload,
  }: RemoveOptions<DataSchema, RemoverPayloadProps> = {},
): RemoveReturn<RemoverPayloadProps> {
  const fetcher = async ({
    id: removedItemId,
    payload = defaultRemoverPayload as RemoverPayloadProps,
  }: ExecProps<RemoverPayloadProps>): Promise<
    RemoverProps<DataSchema, RemoverPayloadProps>
  > => {
    if (!removedItemId) {
      throw new Error('missing id from remove exec')
    }

    await remover({ removedItemId, payload, latestData: data })

    const latestData = arrayDB.remove<DataSchema>(data, {
      id: removedItemId,
      idKey,
    })

    const returnData = { removedItemId, latestData, payload }

    return returnData
  }

  const remove = useAsync({
    fn: fetcher,
    onResult: (props: { result: RemoverProps<DataSchema, RemoverPayloadProps> }) => {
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
