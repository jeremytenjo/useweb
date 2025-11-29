import { mutate as swrMutate, type Cache, type MutatorOptions, useSWRConfig } from 'swr'
import type { UpdateTypes, RemoveTypes } from '@useweb/array-db'
import arrayDB, { type AddTypes } from '@useweb/array-db'
import assert from '@useweb/assert'

import type { InternalFetcherReturn } from '../../'
import formatKey from '../../utils/formatKey'

export type GlobalMutateProps<DataSchema> = {
  cache: Cache
  id: string
  method: 'add' | 'update' | 'remove' | 'clear'
  data: DataSchema
  revalidateIfEmpty?: boolean
  swrMutateProps?: MutatorOptions
  dataIdKey?: string
  addProps?: Partial<AddTypes>
  updateProps?: Partial<UpdateTypes<DataSchema>>
  removeProps?: Partial<RemoveTypes>
  debug?: boolean
}

/**
 * Manually mutate useInfiniteList list data,
 */
function globalMutate<DataSchema>(props: GlobalMutateProps<DataSchema>) {
  assert({
    props,
    requiredProps: ['cache', 'id', 'method', 'data'],
  })

  const { dataIdKey = 'id' } = props
  const id = formatKey(props.id)
  const latestData: InternalFetcherReturn<DataSchema, any> =
    props.cache.get(id)?.data || []
  const listData = latestData.data || []

  let updatedListData: DataSchema[] = []

  if (props.debug) {
    console.log('id', id)
    console.log('latestData', latestData)
    console.log('listData', listData)
    console.log('data', props.data)
    console.log('cache', props.cache)
  }

  if (props.revalidateIfEmpty && !listData.length) {
    if (props.debug) {
      console.log(`revalidating empty ${id} data...`)
    }

    return swrMutate(id)
  }

  // add
  if (props.method === 'add') {
    updatedListData = arrayDB.add<DataSchema>(listData, {
      data: props.data,
      ...(props.addProps || {}),
    })
  }

  // update
  if (props.method === 'update') {
    updatedListData = arrayDB.update<DataSchema>(listData, {
      data: props.data,
      id: props.data[dataIdKey],
      idKey: dataIdKey,
      ...(props.updateProps || {}),
    })
  }

  // remove
  if (props.method === 'remove') {
    updatedListData = arrayDB.remove<DataSchema>(listData, {
      id: props.data[dataIdKey],
      idKey: dataIdKey,
      ...(props.removeProps || {}),
    })
  }

  // clear
  if (props.method === 'clear') {
    updatedListData = []
  }

  const updatedData: InternalFetcherReturn<DataSchema, any> = {
    data: updatedListData,
    nextCursor: latestData.nextCursor,
    totalSize: latestData.totalSize,
    hasMoreData: latestData.hasMoreData,
  }

  if (props.debug) {
    console.log('updatedData', updatedData)
    console.log('updatedListData', updatedListData)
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

export default function useInfiniteListCache() {
  const { cache } = useSWRConfig()

  /**
   * Manually mutate useInfiniteList data
   */
  function mutate<DataSchema>(props: UseGlobalMutateProps<DataSchema>) {
    return globalMutate<DataSchema>({ ...props, cache })
  }

  /**
   * Get data using id
   */
  function getData<DataSchema>(props: { id: string }):
    | {
        data: DataSchema[]
        nextCursor: string | number
        totalSize: number
        hasMoreData: boolean
      }
    | undefined {
    assert({ props })

    const currentData = cache.get(formatKey(props.id))?.data

    return currentData
  }

  /**
   * Override data from id
   */
  function override<DataSchema>(props: { id: string; data: DataSchema[] }): void {
    assert({ props })
    const id = formatKey(props.id)

    swrMutate(id, props.data, {
      revalidate: false,
    })
  }

  /**
   * Get all data from id* user returns user/1, user/2, user/3, etc
   */
  function getDataFromIdFamily<DataSchema>(props: { id: string }) {
    if (props.id === '') {
      throw new Error("id can't be empty")
    }
    assert({ props })
    const rawData: any[] = []

    Array.from(cache as any, ([key, value]) => {
      if (key && value && !key.includes('$swr$')) {
        rawData.push({
          id: key,
          value,
        })
      }
    })

    const allData: DataSchema[] = []

    rawData.map((item) => {
      if (item?.value && item?.id) {
        const matches = item.id.includes(props.id)
        if (matches) {
          allData.push(item.value)
        }
      }
    })

    return allData
  }

  const revalidate = (p: { id: string }) => {
    const id = formatKey(p.id)
    swrMutate(id)
  }

  return { mutate, getData, override, getDataFromIdFamily, cache, revalidate }
}
