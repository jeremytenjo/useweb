import { useEffect, useMemo } from 'react'
import type { User, Session, SupabaseClient } from '@supabase/supabase-js'
import create from 'zustand'
import useAsync, { type UseAsyncProps } from '@useweb/use-async'
import assert from '@useweb/assert'
import useData, { type UseDataProps } from '@useweb/use-data'
import useDataCache from '@useweb/use-data/useDataCache'
import crossfetch from 'cross-fetch'

const usersCollectionName = 'users'

type StoreTypes = {
  user: any
  setUser: (newValue: any) => void
  isSigningIn: boolean
  setIsSigninIn: (newValue: any) => void
  signingInError: boolean
  setSigningInError: (newValue: any) => void
  refetchingFirestoreUser: boolean
  setFetchingFirestoreUser: (newValue: any) => void
  wasUserSignedIn: boolean
  setWasUserSignedIn: (newValue: any) => void
  signedOutThisSession: boolean
  setSignedOutThisSession: (newValue: boolean) => void
}

const useAuthStore = create<StoreTypes>((set) => {
  return {
    // user can be UserSchema, undefined, or false
    // undefined means we haven't checked auth yet
    // false means we checked auth and the user is not signed in
    // true (UserSchema) means we checked auth and the user is signed in return
    user: undefined,
    setUser: (newValue) => {
      return set(() => {
        return { user: newValue }
      })
    },
    isSigningIn: false,
    setIsSigninIn: (newValue) => {
      return set(() => {
        return { isSigningIn: newValue }
      })
    },
    signingInError: false,
    setSigningInError: (newValue) => {
      return set(() => {
        return { signingInError: newValue }
      })
    },
    refetchingFirestoreUser: false,
    setFetchingFirestoreUser: (newValue) => {
      return set(() => {
        return { refetchingFirestoreUser: newValue }
      })
    },
    wasUserSignedIn: false,
    setWasUserSignedIn: (newValue) => {
      return set(() => {
        return { wasUserSignedIn: newValue }
      })
    },
    signedOutThisSession: false,
    setSignedOutThisSession: (newValue) => {
      return set(() => {
        return { signedOutThisSession: newValue }
      })
    },
  }
})

const wasUserSignedInKey = 'wasUserSignedIn'

export const vanillaAuthStore = useAuthStore<any>

export type UseSupabaseAuthProps<
  UserSchema,
  SignInFetcherProps,
  SignUpFetcherProps,
  OnSignUpProps = any,
> = {
  auth: SupabaseClient
  // sign in
  signInFetcher: UseAsyncProps<SignInFetcherProps>['fn']
  onSignIn?: (props: { result: UserSchema }) => any
  onSignInLoading?: (props: { loading: boolean }) => any
  onSignInError?: UseAsyncProps['onError']
  onSignInFirstTime?: (props: { result: UserSchema }) => any
  // sign up
  signUpFetcher: UseAsyncProps<SignUpFetcherProps, OnSignUpProps>['fn']
  onSignUp?: (props: OnSignUpProps) => any
  onSignUpLoading?: (props: { loading: boolean }) => any
  onSignUpError?: UseAsyncProps['onError']
  // other
  onUserNotInDatabase: (props: { authUser: User }) => {
    user: UserSchema
  } | void
  onSignOut?: () => any
}

/**
 * [Docs](https://useweb.dev/?path=/docs/packages-serverless-supabase-auth-usesupabaseauth--example)
 *
 * [Supabase Auth docs](https://supabase.com/docs/reference/javascript/auth-onauthstatechange)
 */
export default function useSupabaseAuth<
  UserSchema,
  SignInFetcherProps,
  SignUpFetcherProps,
  OnSignUpProps = any,
>({
  auth,

  signInFetcher,
  onSignIn = () => {
    return null
  },
  onSignInLoading = () => {
    return null
  },
  onSignInError = () => {
    return null
  },
  onSignInFirstTime = () => {
    return null
  },

  signUpFetcher,
  onSignUp = () => {
    return null
  },
  onSignUpLoading = () => {
    return null
  },
  onSignUpError = () => {
    return null
  },

  onUserNotInDatabase,
  onSignOut = () => {
    return null
  },
}: UseSupabaseAuthProps<
  UserSchema,
  SignInFetcherProps,
  SignUpFetcherProps,
  OnSignUpProps
>) {
  const authStore = useAuthStore()

  useEffect(() => {
    authStore.setWasUserSignedIn(
      window.localStorage.getItem(wasUserSignedInKey) === 'true',
    )

    if (auth) {
      const {
        data: { subscription },
      } = auth.auth.onAuthStateChange(async (event, session) => {
        const userIsSignedIn = Boolean(session?.user?.id)

        if (!authStore.user && userIsSignedIn && !authStore.isSigningIn) {
          try {
            let userDoc: UserSchema | false = false
            authStore.setIsSigninIn(true)

            userDoc = await getUserFromDatabase<UserSchema>({
              id: session?.user?.id,
              supressError: true,
            })

            if (!userDoc && session?.user) {
              // when user signin with OAuth when no user exists in database
              const res: any = onUserNotInDatabase({ authUser: session.user })

              if (!res?.user) {
                return
              } else {
                userDoc = res.user
              }
            }

            if (useAuthStore.getState().user === undefined) {
              onSignInFirstTime({ result: userDoc as UserSchema })
            }

            localStorage.setItem(wasUserSignedInKey, 'true')
            authStore.setUser(userDoc)
            onSignIn({ result: userDoc as UserSchema })
          } catch (error) {
            authStore.setUser(false)
            authStore.setSigningInError(error)
            throw new Error(error)
          } finally {
            authStore.setIsSigninIn(false)
          }
        }

        if (!userIsSignedIn) {
          localStorage.setItem(wasUserSignedInKey, 'false')
          authStore.user === undefined && authStore.setUser(false)
        }
      })

      return () => {
        subscription.unsubscribe()
      }
    }
  }, [])

  const signIn = useAsync({
    fn: signInFetcher,
    onLoading: (loading) => {
      onSignInLoading(loading)
    },
    onError: (error) => {
      onSignInError(error)
    },
  })

  const signUp = useAsync({
    fn: signUpFetcher,
    onResult: (p) => {
      onSignUp(p.result)
    },
    onLoading: (loading) => {
      onSignUpLoading(loading)
    },
    onError: (error) => {
      onSignUpError(error)
    },
  })

  const signOut = async () => {
    if (authStore.user) {
      authStore.setSignedOutThisSession(true)
      authStore.setWasUserSignedIn(false)
      localStorage.setItem(wasUserSignedInKey, 'false')
      authStore.setUser(undefined)
      await auth.auth.signOut()
      onSignOut()
    }
  }

  const setUser = (newUser: UserSchema) => {
    authStore.setUser(newUser)
    onSignIn({ result: newUser })
  }

  const getIsSignedIn = () => {
    // this ensures that it always return the latest user
    const isSignedIn = Boolean(vanillaAuthStore.getState().user)
    return isSignedIn
  }

  const user: UserSchema = useMemo(() => {
    return authStore?.user
  }, [authStore?.user]) as UserSchema

  const isSigningIn = useMemo(() => {
    return Boolean(signIn.loading) || Boolean(authStore.isSigningIn)
  }, [signIn.loading, authStore.isSigningIn])

  const isUserSignedOutAfterInitialAuthAttempt = useMemo(() => {
    return authStore.user === false
  }, [authStore.user])

  const userWasSignedInOrIsSignedIn = useMemo(() => {
    return (
      (authStore.wasUserSignedIn && !isUserSignedOutAfterInitialAuthAttempt) ||
      authStore.user
    )
  }, [authStore.wasUserSignedIn, authStore.user, isUserSignedOutAfterInitialAuthAttempt])

  return {
    user,
    getIsSignedIn,
    signInRes: signIn,
    signIn: signIn.exec,
    isSigningIn,
    signingInError: signIn.publicErrorMessage || signIn.error || authStore.signingInError,
    signOut,
    auth,
    setUser,
    refetchDatabaseUser,
    refetchingDatabaseUser: authStore.refetchingFirestoreUser,
    isUserSignedOutAfterInitialAuthAttempt,
    signUp,
    wasUserSignedIn: authStore.wasUserSignedIn,
    userWasSignedInOrIsSignedIn,
    signedOutThisSession: authStore.signedOutThisSession,
  }
}

export type UseSupabaseAuthReturn = ReturnType<typeof useSupabaseAuth>

// // Utils

// refetchDatabaseUser
export async function refetchDatabaseUser<UserSchema>() {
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

export async function getUserFromDatabase<UserSchema>(props: {
  id: string
  supressError?: boolean
  errorMessage?: string
  cachedUsers?: UserSchema[] | undefined
  idIsDisplayName?: boolean
  supabase?: SupabaseClient
}) {
  const errorMessage = props.errorMessage || `Couldn't find user with id ${props.id}`

  if (!props.id) throw new Error('Missing id')

  if (props.cachedUsers) {
    const cachedUser = props.cachedUsers.find((user: any) => {
      return user?.id === props.id
    })
    if (cachedUser) {
      return cachedUser
    }
  }

  if (!props.supabase) {
    throw new Error('Supabase client is required')
  }

  // search by displayName
  if (props.idIsDisplayName) {
    if (props.cachedUsers) {
      const cachedUser = props.cachedUsers.find((user: any) => {
        return user?.displayName === props.id
      })
      if (cachedUser) {
        return cachedUser
      }
    }

    const { data: users, error } = await props.supabase
      .from(usersCollectionName)
      .select('*')
      .eq('displayName', props.id)
      .limit(1)

    if (error || !users?.length) {
      if (!props.supressError) {
        throw new Error(errorMessage)
      } else {
        return false
      }
    }

    return users[0] as UserSchema
  }

  // search by uid
  if (props.cachedUsers) {
    const cachedUser = props.cachedUsers.find((user: any) => {
      return user?.id === props.id
    })
    if (cachedUser) {
      return cachedUser
    }
  }

  const { data: user, error } = await props.supabase
    .from(usersCollectionName)
    .select('*')
    .eq('id', props.id)
    .single()

  if (error || !user) {
    if (!props.supressError) {
      throw new Error(errorMessage)
    } else {
      return false
    }
  }

  return user as UserSchema
}

// addUserToDatabase
export type AddUserToDatabaseProps<UserSchema> = {
  userData: UserSchema
  supabase: SupabaseClient
}

export async function addUserToDatabase<UserSchema>(
  props: AddUserToDatabaseProps<UserSchema>,
) {
  const { id } = props.userData as any

  if (!id) {
    throw new Error('addUserToDatabase missing id')
  }

  const { error } = await props.supabase
    .from(usersCollectionName)
    .insert(props.userData as any)

  if (error) {
    throw new Error(`Failed to add user to database: ${error.message}`)
  }
}

// Update auth user database data
export type UpdateUserDataProps<UserSchema> = {
  uid: string
  updatedData?: Partial<UserSchema>
  preventRefetchDatabaseUser?: boolean
  supabase: SupabaseClient
}

export async function updateUserData<UserSchema>(props: UpdateUserDataProps<UserSchema>) {
  assert({ props, requiredProps: ['uid', 'supabase'] })

  if (!props.updatedData) {
    throw new Error('missing updatedData')
  }

  const { error } = await props.supabase
    .from(usersCollectionName)
    .update(props.updatedData as any)
    .eq('id', props.uid)

  if (error) {
    throw new Error(`Failed to update user data: ${error.message}`)
  }

  if (!props.preventRefetchDatabaseUser) {
    await refetchDatabaseUser<UserSchema>()
  }
}

export type UseUserProps<UserSchema = any> = {
  id?: string | undefined
  getOptions?: Omit<UseDataProps<UserSchema>['get'], 'fetcher'>
  // search by displayName
  idIsDisplayName?: boolean
  supabase?: SupabaseClient
}

// cached users
export function useUsers<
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
          supabase: props.supabase,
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
    supabase?: SupabaseClient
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
        supabase: props.supabase,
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
      supabase: props.supabase,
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

export async function getIsUsernameTaken<
  UserSchema extends {
    displayName: string
  },
>(props: { username: string; supabase: SupabaseClient }) {
  if (!props.username) {
    throw new Error(`username is undefined`, { cause: {} })
  }

  const { data: users, error } = await props.supabase
    .from(usersCollectionName)
    .select('id')
    .eq('displayName', props.username)
    .limit(1)

  if (error) {
    throw new Error(`Failed to check username availability: ${error.message}`)
  }

  const usernameTaken = users && users.length > 0

  if (usernameTaken) {
    throw new Error('Username taken, please try a different one.', {
      cause: { username: props.username },
    })
  }
}
