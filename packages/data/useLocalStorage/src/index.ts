import { useState } from 'react'
import useSWRImmutable from 'swr/immutable'

type GetterType = { key: string }
type SetterType = { key: string; data: any }
type RemoveType = { key: string }

export type LocalStorageOptionsTypes = {
  getterFunction?: (options: GetterType) => any
  setterFunction?: (options: SetterType) => void
  removeFunction?: (options: RemoveType) => void
}

type UseLocalStorageOptions<DataSchema> = {
  onGet?: (result: DataSchema) => void
  onUpdate?: (result: DataSchema) => void
  onError?: (error: any) => void
  localStorageOptions?: LocalStorageOptionsTypes
}

type UseLocalStorageReturn<DataSchema> = {
  data: DataSchema
  error: any
  updating: boolean
  fetching: boolean
  update: (newData: any) => void
  remove: () => void
}

const defaultGetterFunction = ({ key }: GetterType) => {
  const localStorageData = localStorage.getItem(key)
  return localStorageData
}

const defaultSetterFunction = ({ key, data }: SetterType) => {
  localStorage.setItem(key, data)
}

const defaultRemoveFunction = ({ key }: RemoveType) => {
  localStorage.removeItem(key)
}

/**
 * [Docs](https://capacitorjs.com/docs/apis/storage)
 *
 * @example
 * const getLocalTimers = useLocalStorage('timers')
 */
export default function useLocalStorage<DataSchema>(props: {
  key: string | undefined
  options?: UseLocalStorageOptions<DataSchema>
}): UseLocalStorageReturn<DataSchema> {
  const [updating, setUpdating] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const fetcher = async () => {
    if (!props.key) return null

    const getterFunction =
      props?.options?.localStorageOptions?.getterFunction || defaultGetterFunction
    const localStorageData = await getterFunction({ key: props.key })
    const valueParsed = JSON.parse(localStorageData)

    return valueParsed
  }

  // https://swr.vercel.app/docs/options
  const swr = useSWRImmutable(props.key, fetcher, {
    onSuccess: (data) => {
      props?.options?.onGet && props?.options?.onGet(data)
    },
    onError: (error) => {
      setError(error)
      props?.options?.onError && props?.options?.onError(error)
    },
  })

  const update = async (newData) => {
    if (!props.key) return null

    setError(false)
    setUpdating(true)

    try {
      const valueStringifyed = JSON.stringify(newData)
      const setterFunction =
        props?.options?.localStorageOptions?.setterFunction || defaultSetterFunction
      await setterFunction({ key: props.key, data: valueStringifyed })
      swr.mutate(newData, false)
      props?.options?.onUpdate && props?.options?.onUpdate(newData)
    } catch (error) {
      setError(error)
    } finally {
      setUpdating(false)
    }
  }

  const remove = async () => {
    if (!props.key) return null

    const removeFunction =
      props?.options?.localStorageOptions?.removeFunction || defaultRemoveFunction
    await removeFunction({ key: props.key })
  }

  const fetching = !swr.data && !swr.error

  return { data: swr.data, update, remove, error, updating, fetching }
}
