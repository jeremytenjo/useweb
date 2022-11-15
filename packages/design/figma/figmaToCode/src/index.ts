import log from '../../../../../devtools/utils/log.js'

import figmaApi from './handlers/figmaApi/figmaApi.js'
import generateReactComponents from './handlers/generateReactComponents/generateReactComponents.js'
import type FigmaNodeProps from './data/FigmaNodeProps.js'

export type UserOptionsProps = {
  personalAccessToken: string
  figmaFileId: string
  pageName: string
  outputDir?: string
  storyTitle?: string
  overwrite?: boolean
  prettierConfig?: object
  iconsDir?: string
  filterRootFigmaNodes?: (props: { figmaNode: FigmaNodeProps }) => boolean
}

export type GlobalDataProps = {
  userOptions: UserOptionsProps
  rootFigmaNode: FigmaNodeProps
  figmaFileUrl: string
}

export default async function generateCodeFromFigma(props: UserOptionsProps) {
  const {
    outputDir = 'FigmaToCode/stories/generatedComponents',
    storyTitle = 'FigmaToCode',
    iconsDir = 'src/lib/components/icons',
  } = props

  const userOptions: UserOptionsProps = {
    ...props,
    outputDir,
    storyTitle,
    iconsDir,
  }

  const api = new figmaApi({
    personalAccessToken: userOptions.personalAccessToken,
  })

  const res = await api.getFileNode({
    figmaFileId: userOptions.figmaFileId,
    pageName: userOptions.pageName,
  })

  if (props.filterRootFigmaNodes) {
    //eg filterRootFigmaNodes: ({ figmaNode }) => figmaNode.name.includes('Dropdown')
    const rootFigmaNodeChildren = res.figmaNode.children.filter(
      (figmaNode: FigmaNodeProps) => props.filterRootFigmaNodes?.({ figmaNode }),
    )
    res.figmaNode.children = rootFigmaNodeChildren
  }

  const globalData: GlobalDataProps = {
    userOptions,
    rootFigmaNode: res.figmaNode,
    figmaFileUrl: `https://www.figma.com/file/${
      userOptions.figmaFileId
    }/${res.figmaProjectName.replace(/ /g, '-')}`,
  }

  const successLogMessage = `Generating code for ${res.figmaProjectName} - ${res.figmaNode.name} from ${globalData.figmaFileUrl}`

  console.log(successLogMessage)

  await generateReactComponents({
    globalData,
    figmaNode: globalData.rootFigmaNode,
  })

  log.success(successLogMessage)
}
