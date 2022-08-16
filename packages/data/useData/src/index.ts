import useGet, { type GetOptions, type GetReturn } from './handlers/useGet'
import useCreate, {
  type CreateOptions,
  type CreateReturn,
  type CreatorProps as Creator,
} from './handlers/useCreate'
import useUpdate, {
  type UpdateOptions,
  type UpdateReturn,
  type UpdaterProps as Updater,
} from './handlers/useUpdate'
import useRemove, {
  type RemoveOptions,
  type RemoveReturn,
  type RemoverProps as Remover,
} from './handlers/useRemove'

export type UpdaterProps = Updater
export type CreatorProps = Creator
export type RemoverProps = Remover

export { default as prefetch } from './helpers/prefetch/prefetch'

export type UseDataProps = {
  id: string | undefined
  defaultData?: any
  onlyLocalStorage?: boolean | undefined
  enableLocalStorage?: boolean | undefined
  onChange?: (latestData: any) => any
  get?: GetOptions
  create?: CreateOptions
  remove?: RemoveOptions
  update?: UpdateOptions
}

export type UseDataReturn = {
  get: GetReturn
  create: CreateReturn
  update: UpdateReturn
  remove: RemoveReturn
}

export type HandlerPayloadType = {
  id: UseDataProps['id']
  defaultData: UseDataProps['defaultData']
  onlyLocalStorage: UseDataProps['onlyLocalStorage']
  enableLocalStorage: UseDataProps['enableLocalStorage']
  data: any
  updateData: (newData: any) => void
  onChange?: UseDataProps['onChange']
}

export default function useData({
  id,
  defaultData,
  onChange = () => null,
  onlyLocalStorage,
  enableLocalStorage,
  get: getOptions,
  create: createOptions,
  update: updateOptions,
  remove: removeOptions,
}: UseDataProps): UseDataReturn {
  const handlerPayload: HandlerPayloadType = {
    id,
    defaultData,
    updateData: () => null,
    onChange,
    onlyLocalStorage,
    enableLocalStorage,
    data: [],
  }

  const get = useGet(handlerPayload, getOptions)

  handlerPayload.updateData = get.update
  handlerPayload.data = get.data

  const create = useCreate(handlerPayload, createOptions)
  const update = useUpdate(handlerPayload, updateOptions)
  const remove = useRemove(handlerPayload, removeOptions)

  return {
    get,
    update,
    remove,
    create,
  }
}
