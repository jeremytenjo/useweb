import { connectFirestoreEmulator } from 'firebase/firestore'

declare global {
  interface Window {
    firebase_firestore_emulator_connected: boolean
  }
}

export default function startFirestoreEmulator({
  db,
  dbEmulatorPort,
  disableEmulatorConnection,
}) {
  if (!db) {
    throw new Error('Missing `db` key in `FirebaseProvider`')
  }

  if (!window.firebase_firestore_emulator_connected && !disableEmulatorConnection) {
    connectFirestoreEmulator(db, 'localhost', dbEmulatorPort)
    window.firebase_firestore_emulator_connected = true
  }
}
