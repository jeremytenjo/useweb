import { useEffect, useMemo } from 'react'
import type { SupabaseClient, User, UserAttributes } from '@supabase/supabase-js'
import create from 'zustand'
import useAsync, { type UseAsyncProps } from '@useweb/use-async'
import { PartialRequired } from '@useweb/use-data'

// type UserProfileSchemaConstraints = {
//   id: string
//   email: string
//   username: string
//   photo_url: string
//   created_at: string
// }

type UserType = User | null | undefined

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
    // user can be UserProfileSchema, undefined, or null
    // undefined means we haven't checked auth yet
    // null means we checked auth and the user is not signed in
    // true (UserProfileSchema) means we checked auth and the user is signed in return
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
  SignInFetcherProps,
  SignUpFetcherProps,
  OnSignUpProps = any,
> = {
  supabaseClient: SupabaseClient
  // sign in
  signInFetcher: UseAsyncProps<SignInFetcherProps>['fn']
  onSignIn?: (props: { result: UserType }) => any
  onSignInLoading?: (props: { loading: boolean }) => any
  onSignInError?: UseAsyncProps['onError']
  onSignInFirstTime?: (props: { result: UserType }) => any
  // sign up
  signUpFetcher: UseAsyncProps<SignUpFetcherProps, OnSignUpProps>['fn']
  onSignUp?: (props: OnSignUpProps) => any
  onSignUpLoading?: (props: { loading: boolean }) => any
  onSignUpError?: UseAsyncProps['onError']
  onSignOut?: () => any
  updateUserProps?: Omit<UseAsyncProps<{ updates: UserType }, { user: UserType }>, 'fn'>
}

/**
 * [Docs](https://useweb.dev/?path=/docs/packages-serverless-supabase-auth-usesupabaseauth--example)
 *
 * [Supabase Auth docs](https://supabase.com/docs/reference/javascript/auth-onauthstatechange)
 */
export default function useSupabaseAuth<
  SignInFetcherProps,
  SignUpFetcherProps,
  OnSignUpProps = any,
>(props: UseSupabaseAuthProps<SignInFetcherProps, SignUpFetcherProps, OnSignUpProps>) {
  const authStore = useAuthStore()

  useEffect(() => {
    authStore.setWasUserSignedIn(
      window.localStorage.getItem(wasUserSignedInKey) === 'true',
    )

    if (props.supabaseClient) {
      const {
        data: { subscription },
      } = props.supabaseClient.auth.onAuthStateChange(async (_, session) => {
        const userIsSignedIn = Boolean(session?.user?.id)

        if (!authStore.user && userIsSignedIn && !authStore.isSigningIn) {
          try {
            let userData = {
              ...session?.user?.user_metadata,
              id: session?.user?.id,
              email: session?.user?.email,
            }
            authStore.setIsSigninIn(true)

            if (useAuthStore.getState().user === undefined) {
              props?.onSignInFirstTime?.({ result: userData as UserType })
            }

            localStorage.setItem(wasUserSignedInKey, 'true')
            authStore.setUser(userData as any)

            if (props?.onSignIn) {
              props?.onSignIn({ result: userData as UserType })
            }
          } catch (error) {
            authStore.setUser(null)
            authStore.setSigningInError(error)
            throw new Error(error)
          } finally {
            authStore.setIsSigninIn(false)
          }
        }

        if (!userIsSignedIn) {
          localStorage.setItem(wasUserSignedInKey, 'false')
          authStore.user === undefined && authStore.setUser(null)
        }
      })

      return () => {
        subscription.unsubscribe()
      }
    }
  }, [])

  const signIn = useAsync({
    fn: props.signInFetcher,
    onLoading: (loading) => {
      props?.onSignInLoading?.(loading)
    },
    onError: (error) => {
      props?.onSignInError?.(error)
    },
  })

  const signUp = useAsync({
    fn: props?.signUpFetcher,
    onResult: (p) => {
      props?.onSignUp?.(p.result)
    },
    onLoading: (loading) => {
      props?.onSignUpLoading?.(loading)
    },
    onError: (error) => {
      props?.onSignUpError?.(error)
    },
  })

  const signOut = async () => {
    if (authStore.user) {
      authStore.setSignedOutThisSession(true)
      authStore.setWasUserSignedIn(false)
      localStorage.setItem(wasUserSignedInKey, 'false')
      authStore.setUser(undefined)
      await props?.supabaseClient.auth.signOut({
        scope: 'local',
      })
      props?.onSignOut()
    }
  }

  const setUser = (newUser: UserType | undefined) => {
    authStore.setUser(newUser)

    if (props?.onSignIn) {
      props?.onSignIn?.({ result: newUser })
    }
  }

  const updateUser = useAsync({
    fn: async (p: { updates: UserAttributes }) => {
      const { data, error } = await props?.supabaseClient.auth.updateUser(p.updates)

      if (error) {
        throw new Error(error.message)
      }

      const user = data.user

      if (!user) {
        throw new Error('No user returned from updateUser')
      }

      authStore.setUser(user)

      return { user }
    },
    onResult: props?.updateUserProps?.onResult,
  })

  const getIsSignedIn = () => {
    // this ensures that it always return the latest user
    const isSignedIn = Boolean(vanillaAuthStore.getState().user)
    return isSignedIn
  }

  const isSigningIn = useMemo(() => {
    return Boolean(signIn.loading) || Boolean(authStore.isSigningIn)
  }, [signIn.loading, authStore.isSigningIn])

  const isUserSignedOutAfterInitialAuthAttempt = useMemo(() => {
    return authStore.user === null
  }, [authStore.user])

  const userWasSignedInOrIsSignedIn = useMemo(() => {
    return (
      (authStore.wasUserSignedIn && !isUserSignedOutAfterInitialAuthAttempt) ||
      authStore.user
    )
  }, [authStore.wasUserSignedIn, authStore.user, isUserSignedOutAfterInitialAuthAttempt])

  const signInAnonymously = async () => {
    const res = await props.supabaseClient.auth.signInAnonymously()
    return res
  }

  const user = useMemo(() => {
    return authStore?.user
  }, [authStore?.user]) as PartialRequired<UserType>

  return {
    user,
    getIsSignedIn,
    signInRes: signIn,
    signIn: signIn.exec,
    isSigningIn,
    signingInError: signIn.publicErrorMessage || signIn.error || authStore.signingInError,
    signOut,
    supabaseClient: props.supabaseClient,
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
