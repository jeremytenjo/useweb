import useDataSubscription from '@useweb/use-data-subscription'
import assert from '@useweb/assert'
import type { RealtimeChannel, SupabaseClient } from '@supabase/supabase-js'
import type { UseAsyncOnErrorProps } from '@useweb/use-async'

export type UseSupabaseRealtimeProps<T extends Record<string, any>> = {
  supabaseClient: SupabaseClient
  tableName: string
  initialDataFetcher: () => Promise<{
    data: T | null
    error: any
  }>
  onUpdate?: (props: { data: T; event: any }) => void
  onDelete?: (props: { data: T; event: any }) => void
  onInsert?: (props: { data: T; event: any }) => void
  onError: (props: UseAsyncOnErrorProps<any>) => void
  debug?: boolean
  extraId?: string
} & (
  | {
      triggerColumn: 'id'
      id: string | number | undefined
    }
  | {
      triggerColumn: 'uid'
      uid: string | number | undefined
    }
)

/**
 * Important:
 * - Make sure realtime is enabled for the target table in your Supabase project, enable in the schema devSupabaseTableConfig export
 */
export default function useSupabaseRealtime<
  DataSchema extends { id: string | number } = any,
>(props: UseSupabaseRealtimeProps<DataSchema>): UseSupabaseRealtimeReturn<DataSchema> {
  assert<UseSupabaseRealtimeProps<DataSchema>>({
    props,
    requiredProps: ['supabaseClient', 'tableName', 'triggerColumn'],
  })

  const identifierValue = props.triggerColumn === 'id' ? props.id : props.uid
  const dataId = identifierValue
    ? `${props.tableName}/${props.triggerColumn}/${identifierValue}`
    : undefined

  const subscription = useDataSubscription<DataSchema, any, any, any>({
    id: dataId ? `${dataId}${props.extraId ? `/${props.extraId}` : ''}` : undefined,

    get: {
      fetcher({ next }) {
        if (!identifierValue) {
          throw new Error(`props.${props.triggerColumn} is undefined`)
        }
        if (!dataId) {
          throw new Error(`dataId is undefined`)
        }
        if (props.debug) {
          console.log(`${identifierValue} props`, props)
          console.log(`Make sure realtime is enabled for the ${props.tableName} table`)
          console.log(`dataId`, dataId)
        }

        let channelSub: RealtimeChannel = undefined as any

        props
          .initialDataFetcher()
          .then(
            (
              fetchReturn: Awaited<
                ReturnType<UseSupabaseRealtimeProps<any>['initialDataFetcher']>
              >,
            ) => {
              if (fetchReturn?.error) {
                next(fetchReturn.error)
                return
              }

              next(null, fetchReturn?.data)
            },
          )
          .catch((error) => {
            next(error, null)
          })
          .then(() => {
            props.supabaseClient.realtime.setAuth().then(() => {
              const channel = props.supabaseClient.channel(dataId, {
                config: {
                  private: true,
                },
              })

              if (props.debug) {
                console.log('fetched channel', channel)
              }

              channelSub = channel
                .on('broadcast', { event: 'INSERT' }, ({ payload }) => {
                  const data = payload.record as DataSchema

                  if (props.debug) {
                    console.log('INSERT payload', { payload, data })
                  }

                  next(null, data)
                  props.onInsert &&
                    props.onInsert({
                      data,
                      event: payload,
                    })
                })
                .on('broadcast', { event: 'UPDATE' }, ({ payload }) => {
                  const data = payload.record as DataSchema

                  if (props.debug) {
                    console.log('UPDATE payload', {
                      payload,
                      data,
                    })
                  }

                  next(null, data)
                  props.onUpdate &&
                    props.onUpdate({
                      data,
                      event: payload,
                    })
                })
                .on('broadcast', { event: 'DELETE' }, ({ payload }) => {
                  const data = payload.record as DataSchema

                  if (props.debug) {
                    console.log('DELETE payload', {
                      payload,
                      data,
                    })
                  }

                  next(null, null)
                  props.onDelete &&
                    props.onDelete({
                      data,
                      event: payload,
                    })
                })
                .subscribe(async (status, error) => {
                  if (props.debug) {
                    console.log('status', status)
                    console.log('channelSub', channelSub)
                    console.log('error', error)
                  }

                  if (error) {
                    if (props.debug) {
                      console.log('Supabase Realtime subscription', error)
                    }

                    channelSub.unsubscribe()
                    next(error, null)
                    return
                  }
                })
            })
          })

        return {
          unsubscribe: () => {
            if (channelSub) {
              return channelSub.unsubscribe()
            }
          },
        }
      },

      onGetError: (error) => {
        props.onError && props.onError(error)
      },
    },
  })

  return {
    data: subscription.get.data || undefined,
    loading: subscription.get.fetching,
    error: subscription.get.error,
  }
}

export type UseSupabaseRealtimeReturn<DataSchema extends { id: string | number } = any> =
  {
    data: DataSchema | undefined
    loading: boolean
    error: any
  }
