'use client'

import { useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export type UseNextjsUrlQueryProps<DataSchema> = {
  returnSchema: {
    name: keyof DataSchema
    type: 'string' | 'array' | 'boolean' | 'number'
    persistOnReset?: boolean // If true, this parameter will be included in the URL when resetting
  }[]
  onReset?: () => void
  // if you want to call sever side data or using it in pages directory
  disableShallow?: boolean
}

export default function useNextjsUrlQuery<DataSchema>(
  props: UseNextjsUrlQueryProps<DataSchema>,
): UseNextjsUrlQueryReturn<DataSchema> {
  const router = useRouter()
  const pathname = usePathname() || ''
  const searchParams = useSearchParams()
  const urlString = pathname ? pathname + '?' + searchParams.toString() : undefined

  const push = (p: { params: string | URLSearchParams }) => {
    let url = pathname

    if (p.params) {
      url = pathname + '?' + p.params
    }

    // if you want to call sever side data
    if (props.disableShallow) {
      router.push(url)
      // otherwise, just update the URL without calling server side data
    } else {
      window.history.pushState(null, '', url)
    }
  }

  const reset = () => {
    const persistedData = props.returnSchema.filter((d) => {
      return d.persistOnReset
    })

    if (persistedData.length === 0) {
      push({ params: '' })
    } else {
      const params = new URLSearchParams()

      // add the current url value to the params
      persistedData.forEach((d) => {
        const value = searchParams.get(String(d.name))

        if (value !== null) {
          if (d.type === 'array') {
            params.set(String(d.name), value.split('_').join('_'))
          } else {
            params.set(String(d.name), value)
          }
        }
      })

      if (params.size === 0) {
        push({ params: '' })
      } else {
        push({
          params: params.toString(),
        })
      }
    }

    if (props.onReset) {
      props.onReset()
    }
  }

  function getParamValue(props: {
    value: any
    dataInfo: UseNextjsUrlQueryProps<any>['returnSchema'][0]
  }) {
    const { value, dataInfo } = props

    if (value === undefined || value === '') {
      return null
    }

    if (dataInfo.type === 'string') {
      return String(value)
    }

    if (dataInfo.type === 'array') {
      const arrayValue = Array.isArray(value) ? value.join('_') : String(value)
      return (value.length === 1 && value[0] === '') || value.length === 0
        ? null
        : arrayValue
    }

    if (dataInfo.type === 'boolean') {
      return value ? 'true' : null
    }

    if (dataInfo.type === 'number') {
      const numValue = Number(value)
      return isNaN(numValue) ? null : String(numValue)
    }

    return null
  }

  function update<DataItem extends keyof DataSchema>(p: {
    name: DataItem
    value: NonNullable<DataSchema>[DataItem]
  }) {
    const params = new URLSearchParams(searchParams.toString())
    const name = String(p.name)

    const dataInfo = props.returnSchema.find((d) => {
      return d.name === p.name
    })

    if (!dataInfo) {
      console.log(`No data found for name: ${name}`)
      return
    }

    const value = getParamValue({ value: p.value, dataInfo })

    if (value === null) {
      params.delete(name)
    } else {
      params.set(name, value)
    }

    if (params.size === 0) {
      reset()
    } else {
      push({ params })
    }
  }

  const updateMany = (p: { data: Partial<DataSchema> }) => {
    const params = new URLSearchParams(searchParams.toString())

    Object.entries(p.data).forEach(([key, value]) => {
      const dataInfo = props.returnSchema.find((d) => { return d.name === key })

      if (!dataInfo) {
        return
      }

      const paramValue = getParamValue({ value, dataInfo })

      if (paramValue === null) {
        params.delete(key)
      } else {
        params.set(key, paramValue)
      }
    })

    if (params.size === 0) {
      reset()
    } else {
      push({
        params: params.toString(),
      })
    }
  }

  // create a remove function that removes a specific parameter from the URL
  function remove<DataItem extends keyof DataSchema>(p: { name: DataItem }) {
    const params = new URLSearchParams(searchParams.toString())
    const name = String(p.name)

    if (params.has(name)) {
      params.delete(name)

      push({
        params: params.toString(),
      })
    }
  }

  const query = useMemo(() => {
    const query = {} as DataSchema

    searchParams.forEach((value, key) => {
      const data = props.returnSchema.find((d) => {
        return d.name === key
      })

      if (data) {
        if (data.type === 'string') {
          query[key] = value
        }

        if (data.type === 'array') {
          query[key] = value.split('_')
        }

        if (data.type === 'boolean') {
          query[key] = Boolean(value)
        }

        if (data.type === 'number') {
          const numValue = Number(value)
          query[key] = isNaN(numValue) ? undefined : numValue
        }
      }
    })

    if (Object.keys(query || {}).length === 0) {
      return undefined
    }

    return query
  }, [urlString]) as DataSchema | undefined

  return { query, update, reset, urlString, updateMany, remove }
}

export type UseNextjsUrlQueryReturn<DataSchema> = {
  query: DataSchema | undefined
  update: <DataItem extends keyof DataSchema>(p: {
    name: DataItem
    value: NonNullable<DataSchema>[DataItem]
  }) => void
  reset: () => void
  urlString: string | undefined
  updateMany: (p: { data: Partial<DataSchema> }) => void
  remove: <DataItem extends keyof DataSchema>(p: { name: DataItem }) => void
}
