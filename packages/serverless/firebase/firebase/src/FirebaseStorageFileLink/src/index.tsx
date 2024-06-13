import React from 'react'
import useData from '@useweb/use-data'
import Link from '@useweb/ui/Link'
import { downloadFile } from '@useweb/firebase/useFirebaseStorage'

export type FirebaseStorageFileLinkProps = {
  path: string
  children: any
}

export default function FirebaseStorageFileLink(props: FirebaseStorageFileLinkProps) {
  const res = useData<{
    id: string
    url: string
  }>({
    id: props.path,
    get: {
      fetcher: async () => {
        const res = await downloadFile({
          path: props.path,
        })

        if (res?.url) {
          return []
        }

        return [
          {
            id: props.path,
            ...res,
          },
        ]
      },
    },
  })

  return <Link href={res.get?.firstItem?.url || ''}>{props.children}</Link>
}
