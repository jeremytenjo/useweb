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
  refetchingFirestoreUser: boolean
  setFetchingFirestoreUser: (newValue: any) => void
  hasCheckedAuth: boolean
  setHasCheckedAuth: (newValue: any) => void
}

const useAuthStore = create<StoreTypes>((set) => ({
  user: false,
  setUser: (newValue) => set(() => ({ user: newValue })),
  isSigningIn: false,
  setIsSigninIn: (newValue) => set(() => ({ isSigningIn: newValue })),
  signingInError: false,
  setSigningInError: (newValue) => set(() => ({ signingInError: newValue })),
  refetchingFirestoreUser: false,
  setFetchingFirestoreUser: (newValue) =>
    set(() => ({ refetchingFirestoreUser: newValue })),
  hasCheckedAuth: false,
  setHasCheckedAuth: (newValue) => set(() => ({ hasCheckedAuth: newValue })),
}))

export const vanillaAuthStore = useAuthStore<any>

export type UseFirebaseAuthProps<SignInFetcherReturn, SignInFetcherProps> = {
  auth: AuthInterface
  signInFetcher: (
    props: SignInFetcherProps,
  ) => void | Promise<void>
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
        !authStore.hasCheckedAuth && authStore.setHasCheckedAuth(true)

        // if signing in, fetch user from users firestore collection
        if (authStore.user === false && Boolean(user?.uid)) {
          try {
            authStore.setIsSigninIn(true)
            const firestoreUser = await getUserFromFirestore<SignInFetcherReturn>({
              uid: user?.uid,
            })
            authStore.setUser(firestoreUser)
            if (!firestoreUser) throw new Error(`User was not found in users collection`)

            onSignIn({ result: firestoreUser })
          } catch (error) {
            authStore.setUser(false)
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

  const refetchFirestoreUser = async () => {
    try {
      authStore.setFetchingFirestoreUser(true)
      if (authStore?.user?.uid) {
        const firestoreUser = await getUserFromFirestore<SignInFetcherReturn>({
          uid: authStore.user.uid,
        })
        authStore.setUser(firestoreUser)
      } else {
        throw new Error(
          'Failed to fetch user from collection becuase client user is not signed in',
        )
      }
    } catch (error) {
      throw new Error(error)
    } finally {
      authStore.setFetchingFirestoreUser(false)
    }
  }

  const signIn = useAsync({
    fn: signInFetcher,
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

  const getIsSignedIn = () => {
    // this ensures that it always return the latest user
   const isSignedIn = Boolean(vanillaAuthStore.getState().user)
   return isSignedIn
  }

  const user: SignInFetcherReturn = useMemo(() => {
    return authStore?.user
  }, [authStore?.user])

  const isSigningIn = Boolean(signIn.loading) || Boolean(authStore.isSigningIn)
  const isSignOutAfterInitialAuthAttempt = Boolean(
    authStore.hasCheckedAuth && !isSigningIn && !authStore.user,
  )

  return {
    user,
    getIsSignedIn,
    signIn: signIn.exec,
    isSigningIn,
    signingInError: signIn.error || authStore.signingInError,
    signOut,
    auth,
    setUser,
    refetchFirestoreUser,
    refetchingFirestoreUser: authStore.refetchingFirestoreUser,
    isSignOutAfterInitialAuthAttempt,
  }
}

export type UseFirebaseAuthReturn = ReturnType<typeof useFirebaseAuth>

export async function getUserFromFirestore<UserSchema>({ uid, supressError = false }) {
  if (!uid) throw new Error('Missing uid')

  const db = getFirestore()
  const docRef = doc(db, 'users', uid as string)
  const docSnap = await getDoc(docRef)

  if (docSnap.exists()) {
    const firestoreUser: UserSchema = docSnap.data() as UserSchema
    return firestoreUser
  } else {
    if (!supressError) {
      throw new Error(`User was not found in users collection`)
    } else {
      return false
    }
  }
}
