import fs from 'fs'

export type RemoveEmptyFoldersProps = { source: string }

export default function removeEmptyFolders(props: RemoveEmptyFoldersProps) {
  if (fs.existsSync(props.source)) {
    const files = fs.readdirSync(props.source)

    if (files.length > 0) {
      files.forEach(function (filename) {
        if (fs.statSync(props.source + '/' + filename).isDirectory()) {
          removeEmptyFolders({ source: props.source + '/' + filename })
        } else {
          fs.unlinkSync(props.source + '/' + filename)
        }
      })
      fs.rmdirSync(props.source)
    } else {
      fs.rmdirSync(props.source)
    }
  } else {
    console.log('Directory path not found.')
  }
}
