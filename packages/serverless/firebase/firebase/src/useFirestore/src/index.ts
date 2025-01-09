import type { DocumentReference, DocumentSnapshot } from 'firebase/firestore'
import { type QueryDocumentSnapshot, type DocumentData } from 'firebase/firestore'
import {
  onSnapshot,
  collection,
  doc as firebaseDoc,
  setDoc,
  getFirestore,
} from 'firebase/firestore'
import useDataSubscription from '@useweb/use-data-subscription'

export type FirestoreDocumentType = QueryDocumentSnapshot<DocumentData>

export type UseFirestoreListenerProps<
  DataSchema extends {
    id: string
  },
> = {
  id: string | undefined
  query: DocumentReference
  onChange: (props: { data: DataSchema; doc: DocumentSnapshot }) => any
  onError?: (props: { error: any }) => any
}

export function useFirestoreListener<
  DataSchema extends {
    id: string
  },
>(props: UseFirestoreListenerProps<DataSchema>) {
  const data = useDataSubscription<DataSchema>({
    id: Boolean(props.id) ? `useFirestoreListener/${props.id}` : undefined,
    get: {
      fetcher({ next }) {
        const unsubscribe = onSnapshot(
          props.query,
          (doc) => {
            next(null, doc.data())
            props.onChange({ data: doc.data() as DataSchema, doc })
          },
          (error) => next(error),
        )

        return {
          unsubscribe,
        }
      },

      onGetError: (error) => {
        props.onError && props.onError({ error })
      },
    },
  })

  return data
}

export type CreateFirestoreDocProps<DataSchema> = {
  collectionName: string
  doc: DataSchema
}

export async function createFirestoreDoc<DataSchema>(
  props: CreateFirestoreDocProps<DataSchema>,
) {
  const newDocRef = firebaseDoc(collection(getFirestore(), props.collectionName))
  const createdDoc: DataSchema = {
    ...props.doc,
    id: newDocRef.id,
  }

  await setDoc(newDocRef, createdDoc)

  return createdDoc
}
