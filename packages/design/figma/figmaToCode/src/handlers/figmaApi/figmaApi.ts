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

  async getFileNode({
    figmaFileId,
    pageName,
  }: {
    figmaFileId: string
    pageName?: string
  }) {
    console.log('Getting data from Figma API...')
    console.log(' ')

    const fileNodeData: any = await fetch(
      `https://api.figma.com/v1/files/${figmaFileId}`,
      {
        headers: {
          'X-FIGMA-TOKEN': this.props.personalAccessToken,
        },
      },
    ).then((d) => d.json())

    const [figmaPage] = fileNodeData.document.children.filter((c) => c.name === pageName)
    const figmaProjectName = fileNodeData.name

    return { figmaPage, figmaProjectName }
  }
}
