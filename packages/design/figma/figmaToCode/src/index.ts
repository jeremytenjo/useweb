import figmaApi from './handlers/figmaApi/figmaApi.js'

export type GenerateCodeFromFigmaProps = {
  personalAccessToken: string
  figmaFileId: string
  nodeId?: string
}

export default async function generateCodeFromFigma(props: GenerateCodeFromFigmaProps) {
  const api = new figmaApi({
    personalAccessToken: props.personalAccessToken,
  })

  const res = await api.getFileNode({
    figmaFileId: props.figmaFileId,
    nodeId: props.nodeId,
  })

  const pageName = res.document.name
  console.log(
    `Generating code for ${pageName} page from https://www.figma.com/file/${props.figmaFileId}`,
  )
  const pageContainers = res.document.children

  pageContainers.forEach((pageContainer) => {
    console.log(pageContainer)
  })

  // console.log(JSON.stringify(res, null, 2))
}
