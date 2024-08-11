import { useEffect } from 'react'

import startFirebaseEmulators from './handlers/startFirebaseEmulators/startFirebaseEmulators'

export type LocalStorageOptionsTypes = {
  getterFunction?: (options: { key: string }) => any
  setterFunction?: (options: { key: string; data: any }) => void
  removeFunction?: (options: { key: string }) => void
}

export type AuthOptions = {
  testUserEmail: string
  testUserPassword: string
  authEmulatorPort?: number
}

export type DBOptions = {
  dbEmulatorPort?: number
  disableEmulatorConnection?: boolean
}

type MessagingProps = {
  vapidKey?: string
  forceSupport?: boolean
  serviceWorkerFileName?: string
  onMessage?: (payload: any) => any
  onError?: (error: any) => any
  onFcmRegistrationToken?: (fcmRegistrationToken: string) => any
}

export type FirebaseConfig = {
  apiKey?: string | undefined
  authDomain?: string | undefined
  projectId: string | undefined
  storageBucket?: string | undefined
  messagingSenderId?: string | undefined
  appId?: string | undefined
  measurementId?: string | undefined
}

type FirebaseProviderProps = {
  firebaseApp: any
  firebaseConfig: FirebaseConfig
  envIsDev: boolean
  children: any
  db?: any
  dbOptions?: DBOptions
  auth?: any
  authOptions?: AuthOptions
  localStorageOptions?: LocalStorageOptionsTypes
  messaging?: any
  messagingOptions?: MessagingProps
  analytics?: any
  analyticsOptions?: any
  functions?: any
  functionsOptions?: {
    port?: number
    region?: string
  }
}

type UseFirebaseReturn = Omit<FirebaseProviderProps, 'children'>

declare global {
  interface Window {
    FirebaseProviderData: any
  }
}

export const FirebaseProvider = (props: FirebaseProviderProps) => {
  setFirebaseData(props)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      startFirebaseEmulators({
        auth: props.auth,
        authOptions: props.authOptions,
        db: props.db,
        dbOptions: props.dbOptions,
        functions: props.functions,
        enable: props.envIsDev,
      })
    }
  }, [props.envIsDev])

  return props.children
}

export default function useFirebase(): UseFirebaseReturn {
  return getFirebaseData()
}

const setFirebaseData = (props: FirebaseProviderProps) => {
  if (typeof window === 'undefined') return null
  if (window.FirebaseProviderData) return window.FirebaseProviderData

  window.FirebaseProviderData = {
    ...props,
    children: undefined,
  }
}

const getFirebaseData = () => {
  if (typeof window === 'undefined') return null

  return window.FirebaseProviderData
}
