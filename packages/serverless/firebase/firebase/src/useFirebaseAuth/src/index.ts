import { useEffect, useMemo } from 'react'
import {
  onAuthStateChanged,
  signOut as signOutFromFirebase,
  type Auth as AuthInterface,
} from 'firebase/auth'
import create from 'zustand'
import useAsync from '@useweb/use-async'

type StoreTypes = {
  user: any
  setUser: (newValue: any) => void
}

const useAuthStore = create<StoreTypes>((set) => ({
  user: null,
  setUser: (newValue) => set(() => ({ user: newValue })),
}))

export type UseFirebaseAuthProps<SignInFetcherReturn, SignInFetcherProps> = {
  auth: AuthInterface
  signInFetcher: (
    props: SignInFetcherProps,
  ) => SignInFetcherReturn | Promise<SignInFetcherReturn>
  onSignIn?: (props: { result: SignInFetcherReturn }) => any
  onSignInLoading?: (props: { loading: boolean }) => any
  onSignInError?: (props: { error: any }) => any
  onSignOut?: () => any
}

/**
 * [Docs](https://useweb.dev/?path=/docs/packages-serverless-firebase-auth-usefirebaseauth--example)
 *
 * [Firebase Auth docs](https://firebase.google.com/docs/auth/web/start)
 */
export default function useFirebaseAuth<SignInFetcherReturn, SignInFetcherProps>({
  auth,
  signInFetcher,
  onSignIn = () => null,
  onSignInLoading = () => null,
  onSignInError = () => null,
  onSignOut = () => null,
}: UseFirebaseAuthProps<SignInFetcherReturn, SignInFetcherProps>) {
  const authStore = useAuthStore()

  // useEffect(() => {
  //   if (auth) {
  //     const cleanOnAuthStateChanged = onAuthStateChanged(auth, (user) => {
  //       // onAuthChange({ authState: user })
  //       if (user) authStore.setUser(user)
  //       else {
  //         authStore.setUser(false)
  //       }
  //     })

  //     return () => {
  //       cleanOnAuthStateChanged()
  //     }
  //   }
  // }, [])

  const signIn = useAsync({
    fn: signInFetcher,
    onResult: (result: SignInFetcherReturn) => {
      authStore.setUser(result)
      onSignIn({ result })
    },
    onLoading: (loading) => {
      onSignInLoading({ loading })
    },
    onError: (error) => {
      onSignInError({ error })
    },
  })

  const signOut = async () => {
    if (authStore.user) {
      authStore.setUser(false)
      await signOutFromFirebase(auth)
      onSignOut()
    }
  }

  const setUser = (newUser: SignInFetcherReturn) => {
    authStore.setUser(newUser)
    onSignIn({ result: newUser })
  }

  const user: SignInFetcherReturn = useMemo(() => {
    return authStore?.user
  }, [authStore?.user])

  return {
    user,
    isSignedIn: Boolean(authStore?.user?.uid),
    signIn,
    signOut,
    auth,
    setUser,
  }
}

export type UseFirebaseAuthReturn = ReturnType<typeof useFirebaseAuth>
