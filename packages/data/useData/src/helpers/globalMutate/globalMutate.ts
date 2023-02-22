import { mutate, type Cache, type MutatorOptions, useSWRConfig } from 'swr'
import arrayDB, { type AddTypes, UpdateTypes, RemoveTypes } from '@useweb/array-db'
import assert from '@useweb/assert'

import formatKey from '../../utils/formatKey'

export type GlobalMutateProps<DataSchema> = {
  cache: Cache
  id: string
  method: 'add' | 'update' | 'remove'
  data: DataSchema
  swrMutateProps?: MutatorOptions
  dataIdKey?: string
  addProps?: Partial<AddTypes>
  updateProps?: Partial<UpdateTypes<DataSchema>>
  removeProps?: Partial<RemoveTypes>
}

/**
 * Manually mutate useData data
 */
export default function globalMutate<DataSchema>(props: GlobalMutateProps<DataSchema>) {
  assert({
    props,
    ignoreProps: [
      'swrMutateProps',
      'dataIdKey',
      'addProps',
      'updateProps',
      'removeProps',
    ],
  })

  const { dataIdKey = 'id' } = props
  const id = formatKey(props.id)
  const latestData: DataSchema[] = props.cache.get(id) || []
  console.log({ c: props.cache, id, latestData })
  let updatedData: DataSchema[] = []

  // add
  if (props.method === 'add') {
    updatedData = arrayDB.add<DataSchema>(latestData, {
      data: props.data,
      ...(props.addProps || {}),
    })
  }

  // update
  if (props.method === 'update') {
    updatedData = arrayDB.update<DataSchema>(latestData, {
      data: props.data,
      id: props.data[dataIdKey],
      idKey: dataIdKey,
      ...(props.updateProps || {}),
    })
  }

  // remove
  if (props.method === 'remove') {
    updatedData = arrayDB.remove<DataSchema>(latestData, {
      id: props.data[dataIdKey],
      idKey: dataIdKey,
      ...(props.removeProps || {}),
    })
  }

  mutate(id, updatedData, {
    revalidate: false,
    ...(props.swrMutateProps || {}),
  })

  return { updatedData }
}

export type UseGlobalMutateProps<DataSchema> = Omit<
  GlobalMutateProps<DataSchema>,
  'cache'
>

export function useGlobalMutate<DataSchema>() {
  const { cache } = useSWRConfig()

  const mutate = (props: UseGlobalMutateProps<DataSchema>) => {
    return globalMutate({ ...props, cache })
  }

  return { mutate }
}
