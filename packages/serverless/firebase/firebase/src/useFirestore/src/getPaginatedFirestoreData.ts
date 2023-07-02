import assert from '@useweb/assert'
import {
  collection,
  getCountFromServer,
  getDocs,
  limit,
  query,
  startAfter,
  type Firestore,
  type QueryConstraint,
} from 'firebase/firestore'
import type { FirestoreDocumentType } from '@useweb/firebase/useFirestore'

type ConstraintsProps = QueryConstraint[]

export type GetPaginatedFirestoreDataProps = {
  db: Firestore
  collectionName: string
  constraints: ConstraintsProps
  previousLastVisible: FirestoreDocumentType | undefined
  limit: number
}

type Return<DataSchema> = {
  data: DataSchema[]
  totalDataCount: number
  lastVisible: FirestoreDocumentType | undefined
}

export default async function getPaginatedFirestoreData<DataSchema>(
  props: GetPaginatedFirestoreDataProps,
): Promise<Return<DataSchema>> {
  assert<GetPaginatedFirestoreDataProps>({
    props,
    requiredProps: ['constraints', 'db', 'collectionName', 'limit'],
  })
  const constraints: ConstraintsProps = props.constraints || []
  const data: DataSchema[] = []
  let totalDataCount = 0

  if (props.previousLastVisible) {
    constraints.push(startAfter(props.previousLastVisible))
  }

  constraints.push(limit(props.limit))

  // get data from firestore
  const q = query(collection(props.db, props.collectionName), ...constraints)
  const documentSnapshots = await getDocs(q)
  documentSnapshots.forEach((doc) => {
    data.push(doc.data() as DataSchema)
  })

  // get total number of data on first call
  if (!props.previousLastVisible) {
    const countQueryConstraints: ConstraintsProps = constraints.slice()
    // remove the limit constraint
    countQueryConstraints.pop()
    const countQuery = query(
      collection(props.db, props.collectionName),
      ...countQueryConstraints,
    )
    const snapshot = await getCountFromServer(countQuery)
    totalDataCount = snapshot.data().count
  }

  // get last visible
  const lastVisible = documentSnapshots.docs[documentSnapshots.docs.length - 1]

  return { data, totalDataCount, lastVisible }
}

export type GetPaginatedFirestoreDataReturn<DataSchema> = Promise<Return<DataSchema>>
