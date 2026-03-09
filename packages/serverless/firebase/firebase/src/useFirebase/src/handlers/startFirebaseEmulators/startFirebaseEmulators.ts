import type { AuthOptions, DBOptions } from '../..'

import startAuthEmulator from './handlers/startAuthEmulator'
import startFirestoreEmulator from './handlers/startFirestoreEmulator'
import styleEmulatorWarning from './handlers/styleEmulatorWarning'

type StartFirebaseEmulatorsProps = {
  enable: boolean
  auth?: any
  authOptions?: AuthOptions
  db?: any
  dbOptions?: DBOptions
  functions?: any
}

export default function startFirebaseEmulators({
  enable,
  auth,
  authOptions = {
    authEmulatorPort: 9005,
    testUserEmail: 'user@example.com',
    testUserPassword: 'secretPassword',
  },
  db,
  dbOptions = {
    dbEmulatorPort: 9003,
  },
  functions,
}: StartFirebaseEmulatorsProps) {
  const enabled = enable && (!!auth || !!db || !!functions)
  if (!enabled) return

  const authEmulatorPort = authOptions?.authEmulatorPort
  const dbEmulatorPort = dbOptions?.dbEmulatorPort
  const disableEmulatorConnection = dbOptions?.disableEmulatorConnection

  auth && startAuthEmulator({ auth, authEmulatorPort, ...authOptions })
  db && startFirestoreEmulator({ db, dbEmulatorPort, disableEmulatorConnection })
  styleEmulatorWarning()
}
