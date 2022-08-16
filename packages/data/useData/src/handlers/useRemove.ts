import { Object } from 'ts-toolbelt'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type RemoverProps = {
  removedItemId: ExecProps['id']
  latestData: object[]
  payload?: object
}

export type ExecProps = {
  id: string | number
}

export type RemoveOptions = {
  remover?: (data?: RemoverProps) => any | Promise<any> | undefined
  onRemove?: (result: any) => any
  onRemoveError?: (error: any) => any
  onRemoveLoading?: (loading: boolean) => any
  removerPayload?: object
  idKey?: string
}

export type RemoveReturn = Object.P.Update<
  UseAsyncReturn,
  ['exec'],
  (props: ExecProps) => any
>

export default function useRemove(
  { data = [], updateData, onChange = () => null }: HandlerPayloadType,
  {
    remover = () => null,
    onRemove = () => null,
    onRemoveError = () => null,
    onRemoveLoading = () => null,
    idKey,
    removerPayload = {},
  }: RemoveOptions = {},
): RemoveReturn {
  const fetcher = async ({ id: removedItemId }: ExecProps): Promise<RemoverProps> => {
    const latestData = arrayDB.remove(data, {
      id: removedItemId,
      idKey,
    })

    const returnData = { removedItemId, latestData, payload: removerPayload }

    await remover(returnData)

    return returnData
  }

  const remove = useAsync({
    fn: fetcher,
    onResult: (result: RemoverProps) => {
      updateData(result.latestData)
      onRemove(result)
      onChange(result.latestData)
    },
    onError: (error) => {
      onRemoveError(error)
    },
    onLoading: (loading) => {
      onRemoveLoading(loading)
    },
  })

  return remove
}
