import type { DocumentReference, DocumentSnapshot } from 'firebase/firestore'
import type { QueryDocumentSnapshot, DocumentData } from 'firebase/firestore'
import {
  onSnapshot,
  collection,
  doc as firebaseDoc,
  setDoc,
  getFirestore,
  updateDoc,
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
            next(null, doc.data() as DataSchema)
            props.onChange({ data: doc.data() as DataSchema, doc })
          },
          (error) => {
            return next(error)
          },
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
  data: Omit<DataSchema, 'id'>
}

export async function createFirestoreDoc<DataSchema>(
  props: CreateFirestoreDocProps<DataSchema>,
) {
  const newDocRef = firebaseDoc(collection(getFirestore(), props.collectionName))

  const doc = {
    ...props.data,
    id: newDocRef.id,
  } as DataSchema & {
    id: string
  }

  await setDoc(newDocRef, doc)

  return { doc }
}

export type UpdateFirestoreDocProps<DataSchema> = {
  collectionName: string
  id: string
  data: Partial<Omit<DataSchema, 'id'>>
}

export async function updateFirestoreDoc<DataSchema>(
  props: UpdateFirestoreDocProps<DataSchema>,
) {
  const docRef = firebaseDoc(getFirestore(), props.collectionName, props.id)

  await updateDoc(docRef, props.data)
}
