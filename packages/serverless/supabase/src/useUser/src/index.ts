import useData, { type UseDataProps } from '@useweb/use-data'
import useDataCache from '@useweb/use-data/useDataCache'
import type { SupabaseClient } from '@supabase/supabase-js'

import getUserFromDatabase from '../../getUserFromDatabase/src/index'

const usersCollectionName = 'users'

export type UseUserProps<UserSchema = any> = {
  id?: string | undefined
  getOptions?: Omit<UseDataProps<UserSchema>['get'], 'fetcher'>
  // search by username
  idIsDisplayName?: boolean
  supabaseClient?: SupabaseClient
}

export default function useUser<
  UserSchema extends {
    id: string
  },
>(props: UseUserProps<UserSchema> = {}) {
  // hook
  const users = useData<UserSchema>({
    id: Boolean(props?.id)
      ? `${usersCollectionName}/${props?.id.includes('undefined') ? '_' : props.id}`
      : undefined,
    get: {
      fetcher: async () => {
        const user = await getUserFromDatabase<UserSchema>({
          id: props.id,
          idIsDisplayName: props.idIsDisplayName,
          supabaseClient: props.supabaseClient,
        })
        return user ? [user] : []
      },
      ...(props.getOptions || {}),
    },
  })

  // utils
  const dataCache = useDataCache()

  const addUser = (props: { user: UserSchema; debug?: boolean }) => {
    if (!props.user) {
      throw new Error('user is missing')
    }

    const user: any = props.user

    if (!user.id) {
      throw new Error('id missing from user')
    }

    dataCache.mutate({
      id: `${usersCollectionName}/${user.id}`,
      method: 'add',
      data: props.user,
      debug: props.debug,
    })
  }

  const getUser = async (props: {
    id: string
    debug?: boolean
    supabaseClient?: SupabaseClient
  }): Promise<UserSchema | undefined> => {
    const cachedUsers: any[] =
      dataCache.getData({
        id: `${usersCollectionName}/${props.id}`,
      }) || []

    if (props.debug) {
      console.log('cachedUsers', cachedUsers)
    }

    // no users in cache
    if (!cachedUsers?.length) {
      const databaseUser = await getUserFromDatabase<UserSchema>({
        id: props.id,
        errorMessage: `Couldn't find other user in conversation with id ${props.id}`,
        supabaseClient: props.supabaseClient,
      })

      if (databaseUser) {
        if (props.debug) {
          console.log('added user to cache', databaseUser)
        }

        addUser({
          user: databaseUser,
          debug: props.debug,
        })

        return databaseUser
      }
    }

    // users in cache
    const cachedUser = cachedUsers.find((u) => {
      return u.id === props.id
    })

    if (cachedUser) {
      if (props.debug) {
        console.log('found user in cache', cachedUser)
      }
      return cachedUser
    }

    // user not in cache
    const databaseUser = await getUserFromDatabase<UserSchema>({
      id: props.id,
      errorMessage: `Couldn't find other user in conversation with id ${props.id}`,
      supabaseClient: props.supabaseClient,
    })

    if (databaseUser) {
      if (props.debug) {
        console.log('added user to cache', databaseUser)
      }

      addUser({
        user: databaseUser,
        debug: props.debug,
      })
    }

    return databaseUser || undefined
  }

  const findUserInCache = (props: {
    getFn: (props: { cachedUsers: UserSchema[] }) => UserSchema | undefined
  }) => {
    const cachedUsers: any[] =
      dataCache.getDataFromIdFamily({
        id: usersCollectionName,
      }) || []

    const cachedUser = props.getFn({ cachedUsers })

    return cachedUser
  }

  return {
    user: users.get?.data?.[0] as UserSchema,
    fetching: users.get?.fetching,
    error: users.get?.error,
    getUser,
    findUserInCache,
    addUser,
  }
}

export type UseUserReturn = ReturnType<typeof useUser>
