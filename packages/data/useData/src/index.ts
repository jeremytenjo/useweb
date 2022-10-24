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

export type UpdaterProps<DataSchema> = Updater<DataSchema>
export type CreatorProps<DataSchema> = Creator<DataSchema>
export type RemoverProps<DataSchema> = Remover<DataSchema>

export { default as prefetch } from './helpers/prefetch/prefetch'

export type UseDataProps<DataSchema> = {
  id: string | undefined
  defaultData?: DataSchema[]
  onlyLocalStorage?: boolean | undefined
  enableLocalStorage?: boolean | undefined
  onChange?: ({ latestData }: { latestData: DataSchema[] | undefined }) => any
  get?: GetOptions<DataSchema>
  create?: CreateOptions<DataSchema>
  remove?: RemoveOptions<DataSchema>
  update?: UpdateOptions<DataSchema>
}

export type UseDataReturn<DataSchema> = {
  get: GetReturn<DataSchema>
  create: CreateReturn<DataSchema>
  update: UpdateReturn<DataSchema>
  remove: RemoveReturn
}

export type HandlerPayloadType<DataSchema> = {
  id: UseDataProps<DataSchema>['id']
  defaultData: UseDataProps<DataSchema>['defaultData']
  onlyLocalStorage: UseDataProps<DataSchema>['onlyLocalStorage']
  enableLocalStorage: UseDataProps<DataSchema>['enableLocalStorage']
  data: DataSchema[]
  updateData: ({ newData }: { newData: DataSchema[] | undefined }) => void
  onChange?: UseDataProps<DataSchema>['onChange']
}

export default function useData<
  DataSchema extends object,
  FetcherPayloadProps extends object = any,
>({
  id,
  defaultData,
  onChange = () => null,
  onlyLocalStorage,
  enableLocalStorage,
  get: getOptions,
  create: createOptions,
  update: updateOptions,
  remove: removeOptions,
}: UseDataProps<DataSchema>): UseDataReturn<DataSchema> {
  const handlerPayload: HandlerPayloadType<DataSchema> = {
    id,
    defaultData,
    updateData: () => null,
    onChange,
    onlyLocalStorage,
    enableLocalStorage,
    data: [],
  }

  const get = useGet<DataSchema, FetcherPayloadProps>(handlerPayload, getOptions)

  handlerPayload.updateData = get.update
  handlerPayload.data = get.data

  const create = useCreate<DataSchema>(handlerPayload, createOptions)
  const update = useUpdate<DataSchema>(handlerPayload, updateOptions)
  const remove = useRemove<DataSchema>(handlerPayload, removeOptions)

  return {
    get,
    update,
    remove,
    create,
  }
}
