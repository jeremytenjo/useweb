import dotenv from 'dotenv'

import generateCodeFromFigma from '../src/index.js'

dotenv.config({ path: '.env.local' })

export default async function figmaToCode() {
  const personalAccessToken: string = process.env.FIGMA_API_PERSONAL_ACCESS_TOKEN as any

  await generateCodeFromFigma({
    personalAccessToken,
    // https://www.figma.com/file/foGTHj1byfaHzvrq08n6Xv/Splitbrick-Academy?node-id=132%3A2555 Home Page
    figmaFileId: 'foGTHj1byfaHzvrq08n6Xv',
    nodeId: '132%3A2555',
  })
}

figmaToCode()
