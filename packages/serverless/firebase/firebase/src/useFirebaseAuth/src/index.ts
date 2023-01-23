import { useEffect, useMemo } from 'react'
import {
  onAuthStateChanged,
  signOut as signOutFromFirebase,
  type Auth as AuthInterface,
} from 'firebase/auth'
import { doc, getDoc, getFirestore } from 'firebase/firestore'
import create from 'zustand'
import useAsync from '@useweb/use-async'

type StoreTypes = {
  user: any
  setUser: (newValue: any) => void
  isSigningIn: boolean
  setIsSigninIn: (newValue: any) => void
  signingInError: boolean
  setSigningInError: (newValue: any) => void
}

const useAuthStore = create<StoreTypes>((set) => ({
  user: undefined,
  setUser: (newValue) => set(() => ({ user: newValue })),
  isSigningIn: false,
  setIsSigninIn: (newValue) => set(() => ({ isSigningIn: newValue })),
  signingInError: false,
  setSigningInError: (newValue) => set(() => ({ signingInError: newValue })),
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

  useEffect(() => {
    if (auth) {
      const cleanOnAuthStateChanged = onAuthStateChanged(auth, async (user) => {
        if (authStore.user === undefined && Boolean(user?.uid)) {
          try {
            authStore.setIsSigninIn(true)
            const db = getFirestore()
            const docRef = doc(db, 'users', user?.uid as string)
            const docSnap = await getDoc(docRef)

            if (docSnap.exists()) {
              const user: SignInFetcherReturn = docSnap.data() as SignInFetcherReturn
              authStore.setUser(user)
              onSignIn && onSignIn({ result: user })
            } else {
              authStore.setUser(false)
              throw new Error(`User was not found in users collection`)
            }
          } catch (error) {
            authStore.setSigningInError(error)
            throw new Error(error)
          } finally {
            authStore.setIsSigninIn(false)
          }
        }
      })

      return () => {
        cleanOnAuthStateChanged()
      }
    }
  }, [])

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
    signIn: signIn.exec,
    isSigningIn: Boolean(signIn.loading) || Boolean(authStore.isSigningIn),
    signingInError: signIn.error || authStore.signingInError,
    signOut,
    auth,
    setUser,
  }
}

export type UseFirebaseAuthReturn = ReturnType<typeof useFirebaseAuth>
