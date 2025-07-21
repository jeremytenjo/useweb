import { useEffect, useMemo } from 'react'
import type { User } from 'firebase/auth'
import {
  onAuthStateChanged,
  signOut as signOutFromFirebase,
  type Auth as AuthInterface,
} from 'firebase/auth'
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'
import create from 'zustand'
import useAsync, { type UseAsyncProps } from '@useweb/use-async'
import assert from '@useweb/assert'
import useData, { type UseDataProps } from '@useweb/use-data'
import useDataCache from '@useweb/use-data/useDataCache'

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

export type UseFirebaseAuthProps<
  UserSchema,
  SignInFetcherProps,
  SignUpFetcherProps,
  OnSignUpProps = any,
> = {
  auth: AuthInterface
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
  onUserNotInFirestore: (props: { authUser: User }) => {
    user: UserSchema
  } | void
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

  onUserNotInFirestore,
  onSignOut = () => {
    return null
  },
}: UseFirebaseAuthProps<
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
      const cleanOnAuthStateChanged = onAuthStateChanged(auth, async (user) => {
        const userIsSignedIn = Boolean(user?.uid)

        if (!authStore.user && userIsSignedIn && !authStore.isSigningIn) {
          try {
            let userDoc: UserSchema | false = false
            authStore.setIsSigninIn(true)

            userDoc = await getUserFromFirestore<UserSchema>({
              id: user?.uid,
              supressError: true,
            })

            if (!userDoc && user) {
              // when user signin with google when no user exists in firestore
              const res: any = onUserNotInFirestore({ authUser: user })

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
        cleanOnAuthStateChanged()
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
    refetchFirestoreUser,
    refetchingFirestoreUser: authStore.refetchingFirestoreUser,
    isUserSignedOutAfterInitialAuthAttempt,
    signUp,
    wasUserSignedIn: authStore.wasUserSignedIn,
    userWasSignedInOrIsSignedIn,
    signedOutThisSession: authStore.signedOutThisSession,
  }
}

export type UseFirebaseAuthReturn = ReturnType<typeof useFirebaseAuth>

// // Utils

// refetchFirestoreUser
export async function refetchFirestoreUser<UserSchema>() {
  try {
    vanillaAuthStore.setState({ refetchingFirestoreUser: true })
    if (vanillaAuthStore.getState()?.user?.id) {
      const firestoreUser = await getUserFromFirestore<UserSchema>({
        id: vanillaAuthStore.getState().user.id,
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

export async function getUserFromFirestore<UserSchema>(props: {
  id: string
  supressError?: boolean
  errorMessage?: string
  cachedUsers?: UserSchema[] | undefined
  idIsDisplayName?: boolean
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

  const db = getFirestore()
  const usersCollection = collection(db, usersCollectionName)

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

    const userQuery = query(
      usersCollection,
      where('displayName', '==', props.id),
      limit(1),
    )
    const querySnapshot = await getDocs(userQuery)

    if (querySnapshot.empty) {
      if (!props.supressError) {
        throw new Error(errorMessage)
      } else {
        return false
      }
    }

    const firestoreUser = querySnapshot.docs[0].data() as UserSchema
    return firestoreUser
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

  const docRef = doc(db, usersCollectionName, props.id)
  const docSnap = await getDoc(docRef)

  if (docSnap.exists()) {
    return docSnap.data() as UserSchema
  } else {
    throw new Error(errorMessage)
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
  const { id } = props.userData as any

  if (!id) {
    throw new Error('addUserToFirestore missing id')
  }

  await setDoc(doc(db, usersCollectionName, id), props.userData as any)
}

// Update auth user firestore data
export type UpdateUserDataProps<UserSchema> = {
  uid: string
  updatedData?: Partial<UserSchema>
  nestedUpdatedData?: {
    [key in `${keyof UserSchema & string}.${string}`]: any
  }
  preventRefetchFirestoreUser?: boolean
}

export async function updateUserData<UserSchema>(props: UpdateUserDataProps<UserSchema>) {
  assert({ props, requiredProps: ['uid'] })

  if (!props.updatedData && !props.nestedUpdatedData) {
    throw new Error('missing updatedData or nestedUpdatedData')
  }

  const db = getFirestore()
  const docRef = doc(db, usersCollectionName, props.uid) as any

  await updateDoc(docRef, props.nestedUpdatedData || (props.updatedData as any))

  if (!props.preventRefetchFirestoreUser) {
    await refetchFirestoreUser<UserSchema>()
  }
}

export type UseUserProps<UserSchema = any> = {
  id?: string | undefined
  getOptions?: Omit<UseDataProps<UserSchema>['get'], 'fetcher'>
  // search by displayName
  idIsDisplayName?: boolean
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
        const user = await getUserFromFirestore<UserSchema>({
          id: props.id,
          idIsDisplayName: props.idIsDisplayName,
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
      const firestoreUser = await getUserFromFirestore<UserSchema>({
        id: props.id,
        errorMessage: `Couldn't find other user in conversation with id ${props.id}`,
      })

      if (firestoreUser) {
        if (props.debug) {
          console.log('added user to cache', firestoreUser)
        }

        addUser({
          user: firestoreUser,
          debug: props.debug,
        })

        return firestoreUser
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
    const firestoreUser = await getUserFromFirestore<UserSchema>({
      id: props.id,
      errorMessage: `Couldn't find other user in conversation with id ${props.id}`,
    })

    if (firestoreUser) {
      if (props.debug) {
        console.log('added user to cache', firestoreUser)
      }

      addUser({
        user: firestoreUser,
        debug: props.debug,
      })
    }

    return firestoreUser || undefined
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
>(props: { username: string }) {
  if (!props.username) {
    throw new Error(`username is undefined`, { cause: {} })
  }

  const db = getFirestore()
  const usersRef = collection(db, usersCollectionName)
  const userQuery = query(
    usersRef,
    where('displayName' satisfies keyof UserSchema, '==', props.username),
    limit(1),
  )
  const querySnapshot = await getDocs(userQuery)
  const usernameTaken = !querySnapshot.empty

  if (usernameTaken) {
    throw new Error('Username taken, please try a different one.', {
      cause: { username: props.username },
    })
  }
}
