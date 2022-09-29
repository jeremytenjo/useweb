import fetch from 'node-fetch'

import assert from '../../../../../../node/assert/assert.js'

export type FigmaApiProps = {
  personalAccessToken: string
}

export default class figmaApi {
  props: FigmaApiProps

  constructor(props: FigmaApiProps) {
    this.props = props

    assert({
      condition: !Boolean(props.personalAccessToken),
      message: 'Missing FIGMA_API_PERSONAL_ACCESS_TOKEN in .env.local',
    })
  }

  async getFileNode({ figmaFileId, nodeId }: { figmaFileId: string; nodeId?: string }) {
    console.log('Getting Node data...')
    console.log(' ')

    let fileNodeData: any = await fetch(
      `https://api.figma.com/v1/files/${figmaFileId}/nodes?ids=${nodeId}`,
      {
        headers: {
          'X-FIGMA-TOKEN': this.props.personalAccessToken,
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
