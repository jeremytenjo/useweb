import * as Figma from 'figma-api'

import assert from '../../../../node/assert/assert.js'

export type GenerateCodeFromFigmaProps = {
  personalAccessToken: string
  figmaFileId: string
  nodeId?: string
}

export default async function generateCodeFromFigma(props: GenerateCodeFromFigmaProps) {
  assert({
    condition: !Boolean(props.personalAccessToken),
    message: 'Missing FIGMA_API_PERSONAL_ACCESS_TOKEN in .env.local',
  })

  const api = new Figma.Api({
    personalAccessToken: props.personalAccessToken,
  })

  const file = await api.getFile(props.figmaFileId)

  console.log(file)
}
