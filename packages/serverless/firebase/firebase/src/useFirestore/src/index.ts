import { type QueryDocumentSnapshot, type DocumentData } from 'firebase/firestore'

export type FirestoreDocumentType = QueryDocumentSnapshot<DocumentData>
