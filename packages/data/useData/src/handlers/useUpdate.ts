import { Object } from 'ts-toolbelt'
import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import arrayDB from '@useweb/array-db'

import type { HandlerPayloadType } from '..'

export type UpdaterProps = {
  updatedItem: any
  latestData: object[]
  payload?: object
}

export type ExecProps = {
  id: string | number
  value: any
}

export type UpdateOptions = {
  updater?: (data: UpdaterProps) => any | Promise<any> | undefined
  onUpdate?: (result: any) => any
  onUpdateError?: (error: any) => any
  onUpdateLoading?: (loading: boolean) => any
  updaterPayload?: object
  idKey?: string
}

export type UpdateReturn = Object.P.Update<
  UseAsyncReturn,
  ['exec'],
  (props: ExecProps) => any
>

export default function useUpdate(
  { data: allData = [], updateData, onChange = () => null }: HandlerPayloadType,
  {
    updater = () => null,
    onUpdate = () => null,
    onUpdateError = () => null,
    onUpdateLoading = () => null,
    idKey,
    updaterPayload = {},
  }: UpdateOptions = {},
): UpdateReturn {
  const fetcher = async ({
    id: dataId,
    value: updatedItem,
  }: ExecProps): Promise<UpdaterProps> => {
    const latestData = arrayDB.update(allData, {
      data: updatedItem,
      id: dataId,
      idKey,
    })

    const returnData = { updatedItem, latestData, payload: updaterPayload }

    await updater(returnData)

    return returnData
  }

  const update = useAsync({
    fn: fetcher,
    onResult: (result: UpdaterProps) => {
      updateData(result.latestData)
      onUpdate(result)
      onChange(result.latestData)
    },
    onLoading: (loading) => {
      onUpdateLoading(loading)
    },
    onError: (error) => {
      onUpdateError(error)
    },
  })

  return update
}
