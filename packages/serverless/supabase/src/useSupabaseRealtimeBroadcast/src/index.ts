import useDataSubscription from '@useweb/use-data-subscription'
import assert from '@useweb/assert'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { UseAsyncOnErrorProps } from '@useweb/use-async'

export type UseSupabaseRealtimeBroadcastProps<T extends Record<string, any>> = {
  supabaseClient: SupabaseClient
  type: 'id' | 'uid'
  channelId: string | undefined
  tableName: string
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

export default function useSupabaseRealtimeBroadcast<
  DataSchema extends { id: string | number } = any,
>(
  props: UseSupabaseRealtimeBroadcastProps<DataSchema>,
): UseSupabaseRealtimeBroadcastReturn<DataSchema> {
  assert<UseSupabaseRealtimeBroadcastProps<DataSchema>>({
    props,
    requiredProps: ['supabaseClient', 'tableName'],
  })

  const subscription = useDataSubscription<DataSchema, any, any, any>({
    id: props.channelId,

    get: {
      fetcher({ next }) {
        if (!props.channelId) {
          throw new Error(`props.channelId is undefined`)
        }
        if (props.debug) {
          console.log(`${props.channelId} props`, props)
          console.log(`Make sure database triggers are set up for broadcast messages`)
        }

        // Create topic from tableName and filter for broadcast compatibility
        const channel = props.supabaseClient.channel(`${props.type}:${props.channelId}`, {
          config: { private: true },
        })

        if (props.debug) {
          console.log('fetched channel', channel)
          console.log(
            `Make sure database triggers are set up for table: ${props.tableName}`,
          )
          console.log('Using private channel - make sure authentication is set up')
        }

        const changes = channel
          .on('broadcast', { event: 'UPDATE' }, (payload) => {
            if (props.debug) {
              console.log('UPDATE event received!', payload)
            }

            const data = payload.payload as DataSchema
            next(null, data)
            props.onUpdate &&
              props.onUpdate({
                data,
                event: payload,
              })
          })
          .on('broadcast', { event: 'DELETE' }, (payload) => {
            if (props.debug) {
              console.log('DELETE event received!', payload)
            }

            const data = payload.payload as DataSchema
            next(null, null)
            props.onDelete &&
              props.onDelete({
                data,
                event: payload,
              })
          })
          .on('broadcast', { event: 'INSERT' }, (payload) => {
            if (props.debug) {
              console.log('INSERT event received!', payload)
            }

            const data = payload.payload as DataSchema
            next(null, data)
            props.onInsert &&
              props.onInsert({
                data,
                event: payload,
              })
          })
          .subscribe(async (status, error) => {
            if (props.debug) {
              console.log('status', status)
              console.log('error', error)
            }

            if (status === 'CHANNEL_ERROR' || error) {
              next(error)
              return
            }

            if (status === 'SUBSCRIBED') {
              // Set up authentication for private channel (required for broadcast)
              await props.supabaseClient.realtime.setAuth()

              const { data, error } = await props.initialDataFetcher()

              if (error) {
                next(error)
                return
              }

              next(null, data)
            }
          })

        if (props.debug) {
          console.log('changes return', changes)
        }

        return {
          unsubscribe: () => {
            return changes.unsubscribe()
          },
        }
      },

      onGetError: (error) => {
        if (props.debug) {
          console.log('onGetError', error)
        }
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

export type UseSupabaseRealtimeBroadcastReturn<
  DataSchema extends { id: string | number } = any,
> = {
  data: DataSchema | undefined
  loading: boolean
  error: any
}
