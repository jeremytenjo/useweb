import { useEffect, useMemo } from 'react'
import {
  onAuthStateChanged,
  signOut as signOutFromFirebase,
  User,
  type Auth as AuthInterface,
} from 'firebase/auth'
import { doc, getDoc, getFirestore, setDoc, updateDoc } from 'firebase/firestore'
import create from 'zustand'
import useAsync from '@useweb/use-async'
import objectToArray from '@useweb/object-to-array'
import assert from '@useweb/assert'
import useData, { useDataCache } from '@useweb/use-data'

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
}

const useAuthStore = create<StoreTypes>((set) => ({
  // user can be UserSchema, undefined, or false
  // undefined means we haven't checked auth yet
  // false means we checked auth and the user is not signed in
  // true (UserSchema) means we checked auth and the user is signed in return
  user: undefined,
  setUser: (newValue) => set(() => ({ user: newValue })),
  isSigningIn: false,
  setIsSigninIn: (newValue) => set(() => ({ isSigningIn: newValue })),
  signingInError: false,
  setSigningInError: (newValue) => set(() => ({ signingInError: newValue })),
  refetchingFirestoreUser: false,
  setFetchingFirestoreUser: (newValue) =>
    set(() => ({ refetchingFirestoreUser: newValue })),
  wasUserSignedIn: false,
  setWasUserSignedIn: (newValue) => set(() => ({ wasUserSignedIn: newValue })),
}))

const wasUserSignedInKey = 'wasUserSignedIn'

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

  defaultUserCreator: (props: { authUser: User }) => UserSchema | Promise<UserSchema>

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

  defaultUserCreator,
  onSignOut = () => null,
}: UseFirebaseAuthProps<UserSchema, SignInFetcherProps, SignUpFetcherProps>) {
  const authStore = useAuthStore()

  useEffect(() => {
    authStore.setWasUserSignedIn(
      window.localStorage.getItem(wasUserSignedInKey) === 'true',
    )

    if (auth) {
      const cleanOnAuthStateChanged = onAuthStateChanged(auth, async (user) => {
        const userIsSignedIn = Boolean(user?.uid)

        if (!authStore.user && userIsSignedIn) {
          try {
            let userDoc: UserSchema | false = false
            authStore.setIsSigninIn(true)

            userDoc = await getUserFromFirestore<UserSchema>({
              uid: user?.uid,
              supressError: true,
            })

            if (!userDoc && user) {
              userDoc = await defaultUserCreator({
                authUser: user,
              })
              await addUserToFirestore({ userData: userDoc })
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
        cleanOnAuthStateChanged()
      }
    }
  }, [])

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
      authStore.setWasUserSignedIn(false)
      localStorage.setItem(wasUserSignedInKey, 'false')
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
    signIn: signIn.exec,
    isSigningIn,
    signingInError: signIn.error || authStore.signingInError,
    signOut,
    auth,
    setUser,
    refetchFirestoreUser,
    refetchingFirestoreUser: authStore.refetchingFirestoreUser,
    isUserSignedOutAfterInitialAuthAttempt,
    signUp,
    wasUserSignedIn: authStore.wasUserSignedIn,
    userWasSignedInOrIsSignedIn,
  }
}

export type UseFirebaseAuthReturn = ReturnType<typeof useFirebaseAuth>

// // Utils

// refetchFirestoreUser
export async function refetchFirestoreUser<UserSchema>() {
  try {
    vanillaAuthStore.setState({ refetchingFirestoreUser: true })
    if (vanillaAuthStore.getState()?.user?.uid) {
      const firestoreUser = await getUserFromFirestore<UserSchema>({
        uid: vanillaAuthStore.getState().user.uid,
      })
      vanillaAuthStore.setState({ user: firestoreUser })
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

export async function getUserFromFirestore<UserSchema>({
  uid,
  supressError = false,
  errorMessage = 'User was not found in users collection',
}) {
  if (!uid) throw new Error('Missing uid')

  const db = getFirestore()
  const docRef = doc(db, 'users', uid as string)
  const docSnap = await getDoc(docRef)

  if (docSnap.exists()) {
    const firestoreUser: UserSchema = docSnap.data() as UserSchema
    return firestoreUser
  } else {
    if (!supressError) {
      throw new Error(errorMessage)
    } else {
      return false
    }
  }
}

// addUserToFirestore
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
      'addUserToFirestore missing uid, likely defaultUserCreator is missind uid',
    )
  }

  await setDoc(doc(db, 'users', uid), props.userData as any)
}

// Update auth user firestore data
export type UpdateUserDataProps<UserSchema> = {
  user: UserSchema
  newData: Partial<UserSchema>
  preventRefetchFirestoreUser?: boolean
}

export async function updateUserData<UserSchema>(props: UpdateUserDataProps<UserSchema>) {
  assert({ props, ignoreProps: ['preventRefetchFirestoreUser'] })
  const user: any = props.user

  if (!user?.uid) {
    throw new Error("user is missing uid, can't update user data")
  }

  const db = getFirestore()
  const docRef = doc(db, 'users', user.uid) as any

  await updateDoc(docRef, props.newData as any)

  if (!props.preventRefetchFirestoreUser) {
    await refetchFirestoreUser<UserSchema>()
  }
}

// useUsersStore
type UsersProps = {
  users: { [id: string]: any }
  setUser: (props: any) => any
}

const useUsersStoreRaw = create<UsersProps>((set) => ({
  users: {},
  setUser: (user) =>
    set((state) => {
      if (!user) {
        throw new Error('user not passed')
      }
      const nState = state.users
      nState[user.uid] = user
      const users = nState

      return { users }
    }),
}))

export const useUsersStoreVanilla = useUsersStoreRaw<any>

export function useUsersStore<UserSchema>() {
  const usersStore = useUsersStoreRaw()

  const getUser = async (props: {
    uid?: string
    getFn?: (props: { users: UserSchema[] }) => UserSchema | undefined
  }) => {
    // get user from store
    if (props.getFn) {
      const users: UserSchema[] = objectToArray({
        object: usersStore.users,
        noKey: true,
      })

      const user = props.getFn({ users })
      return { user }
    }

    // get user from uid
    if (!props.uid) throw new Error('props.uid not passed')

    let user: UserSchema | undefined = undefined
    const userFromStore = usersStore.users[props.uid]

    if (userFromStore) {
      user = userFromStore
    } else {
      const fUser = await getUserFromFirestore<UserSchema>({
        uid: props.uid,
        errorMessage: `Couldn't find other user in conversation with id ${props.uid}`,
      })

      if (fUser) {
        usersStore.setUser(fUser)
        user = fUser
      }
    }

    if (!user) {
      throw new Error(`User doesn't exist with id ${props.uid}`)
    }

    return { user: user as UserSchema }
  }

  return { getUser }
}

export function useUsers<UserSchema extends object>(props: { uid?: string | undefined } = {}) {
  // hook
  const users = useData<UserSchema>({
    id: Boolean(props?.uid) ? `users/${props?.uid}` : undefined,
    get: {
      fetcher: async () => {
        const user = await getUserFromFirestore<UserSchema>({
          uid: props.uid,
        })
        return user ? [user] : []
      },
    },
  })

  // utils
  const dataCache = useDataCache()

  const getUser = async (props: {uid: string}) => {
    const cachedUsers: any[] = dataCache.getData({
      id: 'users'
    }) || []

    // no users in cache
    if (!cachedUsers?.length) {
      const firestoreUser = await getUserFromFirestore<UserSchema>({
        uid: props.uid,
        errorMessage: `Couldn't find other user in conversation with id ${props.uid}`,
      })

      dataCache.mutate({
        id: 'users',
        data: firestoreUser,
        method: 'add'
      })

      return firestoreUser
    }

    // users in cache
    const cachedUser = cachedUsers.find(u => u.uid === props.uid)

    if (cachedUser) {
      return cachedUser
    }

    const firestoreUser = await getUserFromFirestore<UserSchema>({
      uid: props.uid,
      errorMessage: `Couldn't find other user in conversation with id ${props.uid}`,
    }) 

    return firestoreUser
  }

  const findUserInCache = (props: {
    getFn: (props: { cachedUsers: UserSchema[] }) => UserSchema | undefined
  }) => {
    const cachedUsers: any[] = dataCache.getData({
      id: 'users'
    }) || []

    const cachedUser = props.getFn({ cachedUsers })
    
    return cachedUser
  }

  return {
    user: users.get?.data?.[0] as UserSchema,
    fetching: users.get?.fetching,
    error: users.get?.error,
    getUser,
    findUserInCache
  }
}
