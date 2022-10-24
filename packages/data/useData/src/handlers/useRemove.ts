import { Object } from 'ts-toolbelt'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type RemoverProps<DataSchema> = {
  removedItemId: ExecProps['id']
  latestData: DataSchema[]
  payload?: any
}

export type ExecProps = {
  id: string | number
}

export type RemoveOptions<DataSchema> = {
  remover?: (data: RemoverProps<DataSchema>) => any | Promise<any> | undefined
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

export default function useRemove<DataSchema, FetcherPayloadProps extends object>(
  {
    data = [],
    updateData,
    onChange = () => null,
  }: HandlerPayloadType<DataSchema, FetcherPayloadProps>,
  {
    remover = () => null,
    onRemove = () => null,
    onRemoveError = () => null,
    onRemoveLoading = () => null,
    idKey,
    removerPayload = {},
  }: RemoveOptions<DataSchema> = {},
): RemoveReturn {
  const fetcher = async ({
    id: removedItemId,
  }: ExecProps): Promise<RemoverProps<DataSchema>> => {
    const latestData = arrayDB.remove<DataSchema>(data, {
      id: removedItemId,
      idKey,
    })

    const returnData = { removedItemId, latestData, payload: removerPayload }

    await remover(returnData)

    return returnData
  }

  const remove = useAsync({
    fn: fetcher,
    onResult: (result: RemoverProps<DataSchema>) => {
      updateData({ newData: result.latestData })
      onRemove(result)
      onChange({ latestData: result.latestData })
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
