import type { UseAsyncProps, UseAsyncReturn } from '@useweb/use-async'
import useAsync from '@useweb/use-async'
import { useEffect } from 'react'
import useSWRSubscription, { type SWRSubscriptionOptions } from 'swr/subscription'

type DataSchemaRoot = {
  id: string | number
}

export type CreatorPayloadSchema<
  DataSchema extends DataSchemaRoot,
  CreatorMetadataSchema,
> = {
  newItem: DataSchema
  metadata?: CreatorMetadataSchema
}

export type UpdaterPayloadSchema<
  DataSchema extends DataSchemaRoot,
  UpdaterMetadataSchema,
> = {
  value: DataSchema
  metadata?: UpdaterMetadataSchema
}

export type RemoverPayloadSchema<
  DataSchema extends DataSchemaRoot,
  RemoverMetadataSchema,
> = {
  itemId: DataSchema['id']
  metadata?: RemoverMetadataSchema
}

export type UseDataSubscriptionProps<
  DataSchema extends DataSchemaRoot,
  CreatorMetadataSchema extends object = any,
  UpdaterMetadataSchema extends object = any,
  RemoverMetadataSchema extends object = any,
> = {
  id: string | undefined
  get: {
    fetcher?: (props: { next: SWRSubscriptionOptions<DataSchema | null>['next'] }) => {
      unsubscribe: () => any
    }
    onGet?: UseAsyncProps<any, DataSchema>['onResult']
    onGetError?: UseAsyncProps<any, DataSchema>['onError']
  }

  create?: {
    creator?: (props: CreatorPayloadSchema<DataSchema, CreatorMetadataSchema>) => any
    onCreate?: UseAsyncProps<
      CreatorPayloadSchema<DataSchema, CreatorMetadataSchema>,
      DataSchema
    >['onResult']
    onCreateError?: UseAsyncProps<
      CreatorPayloadSchema<DataSchema, CreatorMetadataSchema>,
      DataSchema
    >['onError']
  }

  update?: {
    updater?: (props: UpdaterPayloadSchema<DataSchema, UpdaterMetadataSchema>) => any
    onUpdate?: UseAsyncProps<
      UpdaterPayloadSchema<DataSchema, UpdaterMetadataSchema>,
      DataSchema
    >['onResult']
    onUpdateError?: UseAsyncProps<
      UpdaterPayloadSchema<DataSchema, UpdaterMetadataSchema>,
      DataSchema
    >['onError']
  }

  remove?: {
    remover: (props: RemoverPayloadSchema<DataSchema, RemoverMetadataSchema>) => any
    onRemove?: UseAsyncProps<
      RemoverPayloadSchema<DataSchema, RemoverMetadataSchema>,
      DataSchema
    >['onResult']
    onRemoveError?: UseAsyncProps<
      RemoverPayloadSchema<DataSchema, RemoverMetadataSchema>,
      DataSchema
    >['onError']
  }
}

export type UseDataSubscriptionPropsReturn<
  DataSchema extends DataSchemaRoot,
  CreatorMetadataSchema extends object = any,
  UpdaterMetadataSchema extends object = any,
  RemoverMetadataSchema extends object = any,
> = {
  get: {
    data: DataSchema | undefined
    error: any
    fetching: boolean
  }
  create: UseAsyncReturn<
    CreatorPayloadSchema<DataSchema, CreatorMetadataSchema>,
    DataSchema
  >
  update: UseAsyncReturn<
    UpdaterPayloadSchema<DataSchema, UpdaterMetadataSchema>,
    DataSchema
  >
  remove: UseAsyncReturn<
    RemoverPayloadSchema<DataSchema, RemoverMetadataSchema>,
    DataSchema
  >
  id: string | undefined
}

export default function useDataSubscription<
  DataSchema extends {
    id: string | number
  },
  CreatorMetadataSchema extends object = any,
  UpdaterMetadataSchema extends object = any,
  RemoverMetadataSchema extends object = any,
>(
  props: UseDataSubscriptionProps<
    DataSchema,
    CreatorMetadataSchema,
    UpdaterMetadataSchema,
    RemoverMetadataSchema
  >,
): UseDataSubscriptionPropsReturn<
  DataSchema,
  CreatorMetadataSchema,
  UpdaterMetadataSchema,
  RemoverMetadataSchema
> {
  const sWRSubscription = useSWRSubscription(props.id, ([], { next }) => {
    if (!props.get?.fetcher) {
      return
    }

    const res = props.get.fetcher({ next })
    return () => {
      return res.unsubscribe()
    }
  })

  const get = {
    data: sWRSubscription.data as DataSchema | undefined,
    error: sWRSubscription.error,
    fetching: Boolean(!sWRSubscription.data && !sWRSubscription.error && props.id),
  }

  const create = useAsync<
    CreatorPayloadSchema<DataSchema, CreatorMetadataSchema>,
    DataSchema
  >({
    fn: async (p) => {
      if (!props.create?.creator) {
        return
      }

      const res = await props.create.creator(p)
      return res
    },
  })

  const update = useAsync<
    UpdaterPayloadSchema<DataSchema, UpdaterMetadataSchema>,
    DataSchema
  >({
    fn: async (p) => {
      if (!props.update?.updater) {
        return
      }

      const res = await props.update.updater(p)
      return res
    },
  })

  const remove = useAsync<
    RemoverPayloadSchema<DataSchema, RemoverMetadataSchema>,
    DataSchema
  >({
    fn: async (p) => {
      if (!props.remove?.remover) {
        return
      }

      const res = await props.remove.remover(p)
      return res
    },
  })

  useEffect(() => {
    if (get.error) {
      props.get?.onGetError?.(get.error)
    }
  }, [get.error])

  return { get, create, update, remove, id: props.id }
}

export type UseDataSubscriptionReturn = ReturnType<typeof useDataSubscription>
