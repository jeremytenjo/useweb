import { mutate as swrMutate, type Cache, type MutatorOptions, useSWRConfig } from 'swr'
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

  swrMutate(id, updatedData, {
    revalidate: false,
    ...(props.swrMutateProps || {}),
  })

  return { updatedData }
}

export type UseGlobalMutateProps<DataSchema> = Omit<
  GlobalMutateProps<DataSchema>,
  'cache'
>

export function useGlobalMutate() {
  const { cache } = useSWRConfig()

  function mutate<DataSchema>(props: UseGlobalMutateProps<DataSchema>) {
    return globalMutate<DataSchema>({ ...props, cache })
  }

  function getData<DataSchema>(props: { id: string }): DataSchema[] | undefined {
    assert({ props })
    return cache.get(formatKey(props.id))
  }

  function override<DataSchema>(props: { id: string; data: DataSchema[] }): void {
    assert({ props })
    const id = formatKey(props.id)

    swrMutate(id, props.data, {
      revalidate: false,
    })
  }

  return { mutate, getData, override }
}
