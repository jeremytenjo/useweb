import { type QueryDocumentSnapshot, type DocumentData } from 'firebase/firestore'

export {
  default as getPaginatedFirestoreData,
  type GetPaginatedFirestoreDataProps,
  type GetPaginatedFirestoreDataReturn,
} from './getPaginatedFirestoreData'

export type FirestoreDocumentType = QueryDocumentSnapshot<DocumentData>
