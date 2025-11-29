import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'
import figmaApiFetchApi from '../../../utils/figma/figmaApi/figmaApiFetchApi/figmaApiFetchApi.js'
import type { GlobalDataProps } from '../../generateCodeFromFigma.js'
import log from '../../../../../../../../devtools/utils/log.js'
import copyToClipboard from '../../../../../../../../devtools/utils/copyToClipboard/copyToClipboard.js'

export type GetFigmaNodeScreenshotProps = {
  figmaNode: FigmaNodeProps
  globalData: GlobalDataProps
}

export default async function getFigmaNodeScreenshot(props: GetFigmaNodeScreenshotProps) {
  const figmaNodeToScreenshot = props.figmaNode.children[0]
  log.progress(`Getting ${figmaNodeToScreenshot.name} screenshot`)
  const { figmaData: images } = await figmaApiFetchApi({
    url: `images/${props.globalData.userOptions.figmaFileId}?ids=${figmaNodeToScreenshot.id}&format=svg`,
    personalAccessToken: props.globalData.userOptions.personalAccessToken,
  })
  const [figmaNodeScreenshot] = Object.values(images.images)

  if (figmaNodeScreenshot) {
    await copyToClipboard.write(figmaNodeScreenshot as string)
    log.success(`${figmaNodeToScreenshot.name} screenshot - copied to clipboard`)
    console.log(figmaNodeScreenshot)
    console.log('')
  } else {
    console.log('Error fetching screenshot')
  }
}

export type GetFigmaNodeScreenshotReturn = ReturnType<typeof getFigmaNodeScreenshot>
