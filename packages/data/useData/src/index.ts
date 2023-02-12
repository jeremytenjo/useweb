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

export type UseDataProps<DataSchema, FetcherPayloadProps extends object = any> = {
  id: string | undefined
  defaultData?: DataSchema[]
  onlyLocalStorage?: boolean | undefined
  enableLocalStorage?: boolean | undefined
  idKey?: string
  onChange?: (props: { latestData: DataSchema[] | undefined }) => any
  get?: GetOptions<DataSchema, FetcherPayloadProps>
  create?: CreateOptions<DataSchema>
  remove?: RemoveOptions<DataSchema>
  update?: UpdateOptions<DataSchema>
}

export type UseDataReturn<DataSchema, FetcherPayloadProps extends object> = {
  get: GetReturn<DataSchema, FetcherPayloadProps>
  create: CreateReturn<DataSchema>
  update: UpdateReturn<DataSchema>
  remove: RemoveReturn
  mutate: UpdateDateType<DataSchema>
}

export type HandlerPayloadType<DataSchema, FetcherPayloadProps extends object> = {
  id: UseDataProps<DataSchema, FetcherPayloadProps>['id']
  defaultData: UseDataProps<DataSchema, FetcherPayloadProps>['defaultData']
  onlyLocalStorage: UseDataProps<DataSchema, FetcherPayloadProps>['onlyLocalStorage']
  enableLocalStorage: UseDataProps<DataSchema, FetcherPayloadProps>['enableLocalStorage']
  data: DataSchema[]
  updateData: UpdateDateType<DataSchema>
  onChange?: UseDataProps<DataSchema, FetcherPayloadProps>['onChange']
  idKey: string
}

type UpdateDateType<DataSchema> = ({
  newData,
}: {
  newData: DataSchema[] | undefined
}) => void

// shares data with parent or siblings
export default function useData<
  DataSchema extends object,
  FetcherPayloadProps extends object,
>({
  id,
  defaultData,
  onChange = () => null,
  idKey = 'id',
  onlyLocalStorage,
  enableLocalStorage,
  get: getOptions,
  create: createOptions,
  update: updateOptions,
  remove: removeOptions,
}: UseDataProps<DataSchema, FetcherPayloadProps>): UseDataReturn<
  DataSchema,
  FetcherPayloadProps
> {
  const handlerPayload: HandlerPayloadType<DataSchema, FetcherPayloadProps> = {
    id,
    defaultData,
    updateData: () => null,
    onChange,
    onlyLocalStorage,
    enableLocalStorage,
    data: [],
    idKey,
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
    mutate: get.update,
  }
}
