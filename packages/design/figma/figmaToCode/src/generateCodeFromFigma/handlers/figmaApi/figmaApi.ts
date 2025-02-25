export type FigmaApiProps = {
  personalAccessToken: string
  fetch: any
  figmaFileId: string
  figmaPageName: string
}

export default async function figmaApi(props: FigmaApiProps) {
  if (!Boolean(props.personalAccessToken)) {
    throw new Error('Missing FIGMA_API_PERSONAL_ACCESS_TOKEN in .env.local')
  }

  const { fileNodeData }: any = await getFileNodeData({
    fetch: props.fetch,
    figmaFileId: props.figmaFileId,
    personalAccessToken: props.personalAccessToken,
  })

  if (fileNodeData.err) {
    console.log('Figma API error')
    console.log('')
    console.log(fileNodeData.err)
    console.log('')
    process.exit(1)
  }

  const [figmaNode] = fileNodeData.document.children.filter((c) => {
    return c.name.replace(/ /g, '') === props.figmaPageName.replace(/ /g, '')
  })
  if (!figmaNode) {
    throw new Error(`Could not find figma page ${props.figmaPageName}`)
  }

  const figmaProjectName = fileNodeData.name

  return { figmaNode, figmaProjectName, figmaProjectData: fileNodeData }
}

type GetFileNodeDataProps = {
  personalAccessToken: string
  figmaFileId: string
  fetch: any
}

// keep it here in order to import it from node funcitons
export async function getFileNodeData(props: GetFileNodeDataProps) {
  if (!Boolean(props.personalAccessToken)) {
    throw new Error('Missing FIGMA_API_PERSONAL_ACCESS_TOKEN in .env.local')
  }

  const fileNodeData: any = await props
    .fetch(`https://api.figma.com/v1/files/${props.figmaFileId}`, {
      headers: {
        'X-FIGMA-TOKEN': props.personalAccessToken,
      },
    })
    .then((d) => {
      return d.json()
    })

  return { fileNodeData }
}
