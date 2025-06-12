export {
  default as UseDataFallback,
  type UseDataFallbackProps,
} from './helpers/UseDataFallback/UseDataFallback'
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

export type PartialRequired<T> = { [P in keyof T]: T[P] | undefined }

/**
 * Utility type that ensures exactly one property from T must be present
 * while all other properties must be undefined.
 *
 * @example
 * type Example = RequireOneProp<{a: string, b: number}>
 * // Results in:
 * // {a: string, b?: undefined} | {a?: undefined, b: number}
 */
export type RequireOneProp<T> = {
  [K in keyof T]: {
    [P in K]: T[P]
  } & {
    [P in keyof T as P extends K ? never : P]?: undefined
  }
}[keyof T]

export type CreatorProps<DataSchema, CreatorPayloadProps = any> = Creator<
  DataSchema,
  CreatorPayloadProps
>
export type UpdaterProps<DataSchema, UpdaterPayloadProps = any> = Updater<
  DataSchema,
  UpdaterPayloadProps
>
export type RemoverProps<DataSchema, RemoverPayloadProps = any> = Remover<
  DataSchema,
  RemoverPayloadProps
>

export { default as prefetch } from './helpers/prefetch/prefetch'
export { default as useDataCache } from './helpers/useDataCache/useDataCache'
export { default as createUseDataId } from './helpers/createUseDataId/createUseDataId'
export { genDataId } from './handlers/useGet'

export type UseDataProps<
  DataSchema,
  FetcherPayloadProps extends object = any,
  CreatorPayloadProps extends object = any,
  UpdaterPayloadProps extends object = any,
  RemoverPayloadProps extends object = any,
  CreatorReturnExtraData = any,
> = {
  id: string | undefined
  defaultData?: DataSchema[]
  onlyLocalStorage?: boolean | undefined
  enableLocalStorage?: boolean | undefined
  idKey?: string
  onChange?: (props: { latestData: DataSchema[] | undefined }) => any
  get?: GetOptions<DataSchema, FetcherPayloadProps>
  create?: CreateOptions<DataSchema, CreatorPayloadProps, CreatorReturnExtraData>
  remove?: RemoveOptions<DataSchema, RemoverPayloadProps>
  update?: UpdateOptions<DataSchema, UpdaterPayloadProps>
}

export type UseDataReturn<
  DataSchema,
  FetcherPayloadProps extends object,
  CreatorPayloadProps extends object = any,
  UpdaterPayloadProps extends object = any,
  RemoverPayloadProps extends object = any,
  CreatorReturnExtraData = any,
> = {
  get: GetReturn<DataSchema, FetcherPayloadProps>
  create: CreateReturn<DataSchema, CreatorPayloadProps, CreatorReturnExtraData>
  update: UpdateReturn<DataSchema, UpdaterPayloadProps>
  remove: RemoveReturn<RemoverPayloadProps>
  mutate: UpdateDateType<DataSchema>
  id: GetReturn<DataSchema, FetcherPayloadProps>['id']
}

export type HandlerPayloadType<
  DataSchema,
  FetcherPayloadProps extends object,
  CreatorPayloadProps extends object,
> = {
  id: UseDataProps<DataSchema, FetcherPayloadProps, CreatorPayloadProps>['id']
  defaultData: UseDataProps<
    DataSchema,
    FetcherPayloadProps,
    CreatorPayloadProps
  >['defaultData']
  onlyLocalStorage: UseDataProps<
    DataSchema,
    FetcherPayloadProps,
    CreatorPayloadProps
  >['onlyLocalStorage']
  enableLocalStorage: UseDataProps<
    DataSchema,
    FetcherPayloadProps,
    CreatorPayloadProps
  >['enableLocalStorage']
  updateData: UpdateDateType<DataSchema>
  onChange?: UseDataProps<
    DataSchema,
    FetcherPayloadProps,
    CreatorPayloadProps
  >['onChange']
  idKey: string
  getLatestData: GetReturn<DataSchema, CreatorPayloadProps>['getLatestData']
}

type UpdateDateType<DataSchema> = ({
  newData,
}: {
  newData: DataSchema[] | undefined
}) => void

// shares data with parent or siblings
export default function useData<
  DataSchema extends {
    id: string | number
  } = any,
  FetcherPayloadProps extends object = any,
  CreatorPayloadProps extends object = any,
  UpdaterPayloadProps extends object = any,
  RemoverPayloadProps extends object = any,
  CreatorReturnExtraData extends object = any,
>({
  id,
  defaultData,
  onChange = () => {
    return null
  },
  idKey = 'id',
  onlyLocalStorage,
  enableLocalStorage,
  get: getOptions,
  create: createOptions,
  update: updateOptions,
  remove: removeOptions,
}: UseDataProps<
  DataSchema,
  FetcherPayloadProps,
  CreatorPayloadProps,
  any,
  any
>): UseDataReturn<
  DataSchema,
  FetcherPayloadProps,
  CreatorPayloadProps,
  UpdaterPayloadProps,
  RemoverPayloadProps
> {
  const handlerPayload: HandlerPayloadType<
    DataSchema,
    FetcherPayloadProps,
    CreatorPayloadProps
  > = {
    id,
    defaultData,
    updateData: () => {
      return null
    },
    onChange,
    onlyLocalStorage,
    enableLocalStorage,
    idKey,
    getLatestData: () => {
      return {
        latestData: [],
        dataId: null,
      }
    },
  }

  const get = useGet<DataSchema, FetcherPayloadProps>(handlerPayload, getOptions)

  handlerPayload.updateData = get.update
  handlerPayload.getLatestData = get.getLatestData

  const create = useCreate<DataSchema, CreatorPayloadProps, CreatorReturnExtraData>(
    handlerPayload,
    createOptions,
  )
  const update = useUpdate<DataSchema, UpdaterPayloadProps>(handlerPayload, updateOptions)
  const remove = useRemove<DataSchema, RemoverPayloadProps>(handlerPayload, removeOptions)

  return {
    id: get.id,
    get,
    update,
    remove,
    create,
    mutate: get.update,
  }
}
