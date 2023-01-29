import { useEffect, useMemo } from 'react'
import {
  onAuthStateChanged,
  signOut as signOutFromFirebase,
  type Auth as AuthInterface,
  type User,
} from 'firebase/auth'
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore'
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

export type UseFirebaseAuthProps<UserSchema, SignInFetcherProps, SignUpFetcherProps> = {
  auth: AuthInterface
  // sign in
  signInFetcher: (props: SignInFetcherProps) => void | Promise<void>
  onSignIn?: (props: { result: UserSchema }) => any
  onSignInLoading?: (props: { loading: boolean }) => any
  onSignInError?: (props: { error: any }) => any
  // sign up
  signUpFetcher: (props: SignUpFetcherProps) => void | Promise<void>
  onSignUp?: () => any
  onSignUpLoading?: (props: { loading: boolean }) => any
  onSignUpError?: (props: { error: any }) => any
  newUserFirestoreDefaultData: (props: {
    createdAuthUser: User & { accessToken: string }
  }) =>
    | {
        newFirestoreDefaultUserData: UserSchema
      }
    | Promise<{
        newFirestoreDefaultUserData: UserSchema
      }>

  onSignOut?: () => any
}

/**
 * [Docs](https://useweb.dev/?path=/docs/packages-serverless-firebase-auth-usefirebaseauth--example)
 *
 * [Firebase Auth docs](https://firebase.google.com/docs/auth/web/start)
 */
export default function useFirebaseAuth<
  UserSchema,
  SignInFetcherProps,
  SignUpFetcherProps,
>({
  auth,

  signInFetcher,
  onSignIn = () => null,
  onSignInLoading = () => null,
  onSignInError = () => null,

  signUpFetcher,
  onSignUp = () => null,
  onSignUpLoading = () => null,
  onSignUpError = () => null,

  onSignOut = () => null,
  newUserFirestoreDefaultData,
}: UseFirebaseAuthProps<UserSchema, SignInFetcherProps, SignUpFetcherProps>) {
  const authStore = useAuthStore()

  useEffect(() => {
    if (auth) {
      const cleanOnAuthStateChanged = onAuthStateChanged(auth, async (user) => {
        !authStore.hasCheckedAuth && authStore.setHasCheckedAuth(true)

        // if signing in, fetch user from users firestore collection
        if (authStore.user === false && Boolean(user?.uid)) {
          try {
            authStore.setIsSigninIn(true)
            let signedInUser: any = false

            const firestoreUser = await getUserFromFirestore<UserSchema>({
              uid: user?.uid,
              supressError: true,
            })

            if (firestoreUser) {
              signedInUser = firestoreUser
            }
            // is new user, eg google sign in buttono crees new auth users if non extis,usethis to update firesore users withh deafutdta
            else {
              const { newFirestoreDefaultUserData } = await newUserFirestoreDefaultData({
                createdAuthUser: user as any,
              })

              await addUserToFirestore({
                userData: newFirestoreDefaultUserData,
              })

              if (!newFirestoreDefaultUserData)
                throw new Error(
                  'Missing newFirestoreDefaultUserData return newUserFirestoreDefaultData',
                )
              signedInUser = newFirestoreDefaultUserData
            }

            authStore.setUser(signedInUser)
            onSignIn({ result: signedInUser })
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
        const firestoreUser = await getUserFromFirestore<UserSchema>({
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

  const signUp = useAsync({
    fn: signUpFetcher,
    onResult: () => {
      onSignUp()
    },
    onLoading: (loading) => {
      onSignUpLoading({ loading })
    },
    onError: (error) => {
      onSignUpError({ error })
    },
  })

  const signOut = async () => {
    if (authStore.user) {
      authStore.setUser(false)
      await signOutFromFirebase(auth)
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
    signUp,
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

export type AddUserToFirestoreProps<UserSchema> = {
  userData: UserSchema
}

export async function addUserToFirestore<UserSchema>(
  props: AddUserToFirestoreProps<UserSchema>,
) {
  const db = getFirestore()
  const { uid } = props.userData as any

  if (!uid) {
    throw new Error(
      'addUserToFirestore missing uid, likely newFirestoreDefaultUserData is missind uid',
    )
  }

  await setDoc(doc(db, 'users', uid), props.userData as any)
}
