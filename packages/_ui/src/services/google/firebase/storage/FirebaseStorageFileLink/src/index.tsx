import React from 'react'
import useData from '@useweb/use-data'
import type { LinkProps } from '@useweb/ui/Link'
import Link from '@useweb/ui/Link'
import { downloadFile } from '@useweb/firebase/useFirebaseStorage'

export type FirebaseStorageFileLinkProps = {
  path: string
  children: any
  sx?: LinkProps['sx']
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

        if (!res?.url) {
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

  const url = res.get?.firstItem?.url

  if (!url) {
    return props.children
  }

  return (
    <Link
      href={url}
      newTab
      download
      sx={{
        pointerEvents: 'auto',
        ...props.sx,
      }}
    >
      {props.children}
    </Link>
  )
}
