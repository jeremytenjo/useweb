import { useRef } from 'react'
import Airtable from 'airtable'

import useAsync from '../../useAsync/src'

import create from './handlers/create'
import getMultiple from './handlers/getMultiple'
import getSingle from './handlers/getSingle'
import remove from './handlers/remove'
import update from './handlers/update'

type UseAirtableOptions = {
  method?: 'getPage' | 'find' | 'create' | 'update' | 'delete' | 'select'
  data?: any
  apiKey?: string
  onSubmitSuccess?: (response: any) => any
}

export default function useAirtable(
  baseId: string,
  table: string,
  {
    method = 'select',
    data: initialData,
    apiKey,
    onSubmitSuccess = () => {
      return null
    },
  }: UseAirtableOptions = {},
) {
  const fetchNextPageRef = useRef(null)

  const airtableApiKey = process.env.AIRTABLE_API_KEY || apiKey

  if (!airtableApiKey) {
    throw 'An API key is required to connect to Airtable'
  }

  const base = new Airtable({ apiKey: airtableApiKey }).base(baseId)(table)

  const fetcher = (data = initialData) => {
    return new Promise(async (resolve, reject) => {
      let mutlipleData: any = null
      try {
        let response: any = null
        switch (method) {
          case 'getPage':
            mutlipleData = await getMultiple({ base, data })
            response = mutlipleData.records
            fetchNextPageRef.current = mutlipleData.fetchNextPageFunction
            break
          case 'find':
            response = await getSingle({ base, data })
            break
          case 'create':
            response = await create({ base, data })
            break
          case 'update':
            response = await update({ base, data })
            break
          case 'delete':
            response = await remove({ base, data })
            break
          default:
            break
        }
        onSubmitSuccess(response)
        resolve(response)
      } catch (error) {
        reject(error)
      }
    })
  }
  const dataHook = useAsync({
    fn: fetcher,
  })

  const fetchNextPage = () => {
    if (typeof fetchNextPageRef.current === 'function') {
      fetchNextPageRef.current()
    }
  }

  return { ...dataHook, fetchNextPage }
}
