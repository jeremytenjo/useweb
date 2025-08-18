import { vanillaAuthStore } from '../../useSupabaseAuth/src/index'
import getUserFromDatabase from '../../getUserFromDatabase/src/index'
import { SupabaseClient } from '@supabase/supabase-js'

export type RefetchDatabaseUserProps = {
  supabaseClient: SupabaseClient
}

export default async function refetchDatabaseUser<UserSchema>(
  props: RefetchDatabaseUserProps,
) {
  try {
    vanillaAuthStore.setState({ refetchingFirestoreUser: true })
    if (vanillaAuthStore.getState()?.user?.id) {
      const databaseUser = await getUserFromDatabase<UserSchema>({
        id: vanillaAuthStore.getState().user.id,
        supabaseClient: props.supabaseClient,
      })
      vanillaAuthStore.setState({ user: databaseUser })
    } else {
      throw new Error(
        'Failed to fetch user from collection becuase client user is not signed in',
      )
    }
  } catch (error) {
    throw new Error(error)
  } finally {
    vanillaAuthStore.setState({ refetchingFirestoreUser: false })
  }
}

export type RefetchDatabaseUserReturn = ReturnType<typeof refetchDatabaseUser>
