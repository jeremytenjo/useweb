import fetch from 'node-fetch'

import createFile from '../../../node/createFile/createFile'

/**
 * @example
 * downloadImage(url, dest)
 */
export default async function downloadImage(url, dest) {
  try {
    const res = await fetch(url)
    const fileContent = await res.text()

    await createFile(dest, fileContent, { nojs: true, noTimestamp: true })
  } catch (error) {
    console.error(`Error downloading image from ${url} \n ${error}`)
  }
}
