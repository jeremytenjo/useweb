import { readdir } from 'fs/promises'

export type GetDirectoriesProps = { source: string }

// https://stackoverflow.com/questions/18112204/get-all-directories-within-directory-nodejs
export default async function getDirectories(props: GetDirectoriesProps) {
  let directories: any = await readdir(props.source, { withFileTypes: true })
  directories = directories
    .filter((dirent) => {
      return dirent.isDirectory()
    })
    .map((dirent) => {
      return dirent.name
    })

  return directories
}
