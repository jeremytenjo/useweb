import fs from 'fs-extra'
import { format } from 'oxfmt'

const addTimestamp = (fileContent: string) => {
  const fileContentWithTimestamp = `
 /**
 * DON'T EDIT THIS FILE
 * This file is auto generated
 */
  
  ${fileContent}
  `
  return fileContentWithTimestamp
}

type Options = {
  nojs?: boolean
  noTimestamp?: boolean
}

export default async function createFile(
  filePath: string,
  fileContent: string,
  options?: Options,
) {
  const formateed = options?.nojs
    ? fileContent
    : await format(
        'generated.ts',
        options?.noTimestamp ? fileContent : addTimestamp(fileContent),
        { singleQuote: true },
      ).then((result) => { return result.code })

  fs.outputFileSync(filePath, formateed, (err) => {
    if (err) throw err
  })
}
