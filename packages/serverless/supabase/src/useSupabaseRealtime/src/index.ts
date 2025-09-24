import useDataSubscription from '@useweb/use-data-subscription'
import assert from '@useweb/assert'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { UseAsyncOnErrorProps } from '@useweb/use-async'

export type UseSupabaseRealtimeProps<T extends Record<string, any>> = {
  supabaseClient: SupabaseClient
  id: string | undefined
  tableName: string
  filter: string
  initialDataFetcher: () => Promise<{
    data: T | null
    error: any
  }>
  onUpdate?: (props: { data: T; event: any }) => void
  onDelete?: (props: { data: T; event: any }) => void
  onInsert?: (props: { data: T; event: any }) => void
  onError?: (props: UseAsyncOnErrorProps<any>) => void
  debug?: boolean
}

/**
 * Important:
 * - Make sure realtime is enabled for the target table in your Supabase project, enable in the schema devSupabaseTableConfig export
 */
export default function useSupabaseRealtime<
  DataSchema extends { id: string | number } = any,
>(props: UseSupabaseRealtimeProps<DataSchema>): UseSupabaseRealtimeReturn<DataSchema> {
  assert<UseSupabaseRealtimeProps<DataSchema>>({
    props,
    requiredProps: ['supabaseClient', 'tableName', 'filter'],
  })

  const subscription = useDataSubscription<DataSchema, any, any, any>({
    id: props.id,

    get: {
      fetcher({ next }) {
        if (!props.id) {
          throw new Error(`props.id is undefined`)
        }
        if (props.debug) {
          console.log(`${props.id} props`, props)
          console.log(`Make sure realtime is enabled for the ${props.tableName} table`)
        }

        const channel = props.supabaseClient.channel(props.id)

        if (props.debug) {
          console.log('fetched channel', channel)
        }

        channel
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: props.tableName,
              filter: props.filter,
            },
            (payload) => {
              if (props.debug) {
                console.log('Change received!', payload)
              }

              if (payload.eventType === 'UPDATE') {
                const data = payload.new as DataSchema
                next(null, data)
                props.onUpdate &&
                  props.onUpdate({
                    data,
                    event: payload,
                  })
              } else if (payload.eventType === 'DELETE') {
                const data = payload.old as DataSchema
                next(null, null)
                props.onDelete &&
                  props.onDelete({
                    data,
                    event: payload,
                  })
              } else if (payload.eventType === 'INSERT') {
                const data = payload.new as DataSchema
                next(null, data)
                props.onInsert &&
                  props.onInsert({
                    data,
                    event: payload,
                  })
              }
            },
          )
          .subscribe(async (status) => {
            if (props.debug) {
              console.log('status', status)
            }

            if (status === 'SUBSCRIBED') {
              const { data, error } = await props.initialDataFetcher()

              if (error) {
                next(error)
                return
              }

              next(null, data)
            }
          })

        return {
          unsubscribe: () => {
            return props.supabaseClient.removeChannel(channel)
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
