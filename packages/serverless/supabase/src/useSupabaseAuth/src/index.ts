import { useEffect, useMemo } from 'react'
import type { SupabaseClient, UserAttributes } from '@supabase/supabase-js'
import create from 'zustand'
import useAsync, { type UseAsyncProps } from '@useweb/use-async'
import { PartialRequired } from '@useweb/use-data'

type UserSchemaConstraints = {
  id: string
  email: string
  username: string
  photo_url: string
  created_at: string
}

type UserType = UserAttributes | false | undefined

type StoreTypes = {
  user: UserType
  setUser: (newValue: UserType) => void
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
  UserSchema extends UserSchemaConstraints,
  SignInFetcherProps,
  SignUpFetcherProps,
  OnSignUpProps = any,
> = {
  supabaseClient: SupabaseClient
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
  onSignOut?: () => any
  onUserUpdated?: (props: { user: UserType | undefined }) => any
}

/**
 * [Docs](https://useweb.dev/?path=/docs/packages-serverless-supabase-auth-usesupabaseauth--example)
 *
 * [Supabase Auth docs](https://supabase.com/docs/reference/javascript/auth-onauthstatechange)
 */
export default function useSupabaseAuth<
  UserSchema extends UserSchemaConstraints,
  SignInFetcherProps,
  SignUpFetcherProps,
  OnSignUpProps = any,
>({
  supabaseClient,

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

  onUserUpdated = () => {
    return null
  },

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

    if (supabaseClient) {
      const {
        data: { subscription },
      } = supabaseClient.auth.onAuthStateChange(async (_, session) => {
        const userIsSignedIn = Boolean(session?.user?.id)

        if (!authStore.user && userIsSignedIn && !authStore.isSigningIn) {
          try {
            let userData = {
              ...session?.user?.user_metadata,
              id: session?.user?.id,
              email: session?.user?.email,
            } as UserSchema
            authStore.setIsSigninIn(true)

            if (useAuthStore.getState().user === undefined) {
              onSignInFirstTime({ result: userData as UserSchema })
            }

            localStorage.setItem(wasUserSignedInKey, 'true')
            authStore.setUser(userData as any)
            onSignIn({ result: userData as UserSchema })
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
      await supabaseClient.auth.signOut({
        scope: 'local',
      })
      onSignOut()
    }
  }

  const setUser = (newUser: UserSchema | undefined) => {
    authStore.setUser(newUser)
    onSignIn({ result: newUser })
  }

  const updateUser = async (p: { updates: UserAttributes }) => {
    const { data, error } = await supabaseClient.auth.updateUser(p.updates)

    if (error) {
      throw new Error(error.message)
    }

    const user = data.user

    authStore.setUser(user)

    if (onUserUpdated) {
      onUserUpdated({ user })
    }

    return { user }
  }

  const getIsSignedIn = () => {
    // this ensures that it always return the latest user
    const isSignedIn = Boolean(vanillaAuthStore.getState().user)
    return isSignedIn
  }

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

  const signInAnonymously = async () => {
    const res = await supabaseClient.auth.signInAnonymously()
    return res
  }

  const user = useMemo(() => {
    return authStore?.user
  }, [authStore?.user]) as PartialRequired<UserSchema>

  return {
    user,
    getIsSignedIn,
    signInRes: signIn,
    signIn: signIn.exec,
    isSigningIn,
    signingInError: signIn.publicErrorMessage || signIn.error || authStore.signingInError,
    signOut,
    supabaseClient,
    setUser,
    refetchingDatabaseUser: authStore.refetchingFirestoreUser,
    isUserSignedOutAfterInitialAuthAttempt,
    signUp,
    wasUserSignedIn: authStore.wasUserSignedIn,
    userWasSignedInOrIsSignedIn,
    signedOutThisSession: authStore.signedOutThisSession,
    signInAnonymously,
    updateUser,
  }
}

export type UseSupabaseAuthReturn = ReturnType<typeof useSupabaseAuth>
