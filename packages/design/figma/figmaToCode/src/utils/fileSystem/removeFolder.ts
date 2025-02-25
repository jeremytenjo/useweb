import fs from 'fs'

export type RemoveFolderProps = { source: string }

export default function removeFolder(props: RemoveFolderProps) {
  return new Promise((resolve) => {
    fs.rm(props.source, { recursive: true }, () => {
      return resolve(true)
    })
  })
}
