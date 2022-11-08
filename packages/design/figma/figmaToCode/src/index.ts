import figmaApi from './handlers/figmaApi/figmaApi.js'
import getOutputComponent from './handlers/getOutputComponent/getOutputComponent.js'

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

  const componentName = res.document.name

  console.log(
    `Generating code for ${componentName} from https://www.figma.com/file/${props.figmaFileId}`,
  )

  getOutputComponent({
    figmaComponent: res.document,
    outpuDir: 'stories/generatedComponents',
  })

  // console.log(JSON.stringify(res, null, 2))
}
