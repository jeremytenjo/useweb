import fetch from 'node-fetch'

import assert from '../../../../../../node/assert/assert.js'

export type FigmaApiProps = {
  personalAccessToken: string
}

export default class figmaApi {
  personalAccessToken: FigmaApiProps['personalAccessToken']

  constructor({ personalAccessToken }: FigmaApiProps) {
    this.personalAccessToken = personalAccessToken

    assert({
      condition: !Boolean(personalAccessToken),
      message: 'Missing FIGMA_API_PERSONAL_ACCESS_TOKEN in .env.local',
    })
  }

  async getFileNode({ figmaFileId, nodeId }: { figmaFileId: string; nodeId?: string }) {
    console.log('Getting Node data...')

    let fileNodeData: any = await fetch(
      `https://api.figma.com/v1/files/${figmaFileId}/nodes?ids=${nodeId}`,
      {
        headers: {
          'X-FIGMA-TOKEN': this.personalAccessToken,
        },
      },
    ).then((d) => d.json())

    let nodeData: any = null

    for (const fileNodeInfo in fileNodeData.nodes) {
      nodeData = fileNodeInfo
      break
    }
    fileNodeData = fileNodeData.nodes[nodeData]

    return fileNodeData
  }
}
