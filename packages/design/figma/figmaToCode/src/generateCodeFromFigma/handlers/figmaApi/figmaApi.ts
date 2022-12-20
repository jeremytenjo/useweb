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

  console.log('Getting data from Figma API...')
  console.log(' ')

  const isNode = typeof window === 'undefined'
  const getFileNodeDataPath = `../../../utils/figma/figmaApi/getFileNodeData/getFileNodeData${
    isNode ? '.js' : ''
  }`

  const getFileNodeData = (await import(getFileNodeDataPath)).default

  const { fileNodeData }: any = await getFileNodeData({
    fetch: props.fetch,
    figmaFileId: props.figmaFileId,
    personalAccessToken: props.personalAccessToken,
  })

  const [figmaNode] = fileNodeData.document.children.filter(
    (c) => c.name.replace(/ /g, '') === props.figmaPageName.replace(/ /g, ''),
  )
  if (!figmaNode) {
    throw new Error(`Could not find figma page ${props.figmaPageName}`)
  }

  const figmaProjectName = fileNodeData.name

  return { figmaNode, figmaProjectName, figmaProjectData: fileNodeData }
}
