import { vanillaAuthStore } from '../../useSupabaseAuth/src/index'
import getUserFromDatabase from '../../getUserFromDatabase/src/index'

export default async function refetchDatabaseUser<UserSchema>() {
  try {
    vanillaAuthStore.setState({ refetchingFirestoreUser: true })
    if (vanillaAuthStore.getState()?.user?.id) {
      const databaseUser = await getUserFromDatabase<UserSchema>({
        id: vanillaAuthStore.getState().user.id,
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
