import fetch from 'node-fetch'

import { type GlobalDataProps } from '../../../../../generateCodeFromFigma/generateCodeFromFigma.js'
import convertSVGToReactSVG from '../../../../convertSVGToReactSVG.js'
import type FigmaNodeProps from '../../../../../data/FigmaNodeProps.js'
import figmaApiFetchApi from '../../../figmaApi/figmaApiFetchApi/figmaApiFetchApi.js'

export type GetSvgContentProps = {
  figmaNode: FigmaNodeProps
  figmaFileId: string
  globalData: GlobalDataProps
}

export default async function getSVGContent(props: GetSvgContentProps) {
  try {
    const { figmaData: images } = await figmaApiFetchApi({
      url: `images/${props.figmaFileId}?ids=${props.figmaNode.id}&format=svg`,
      personalAccessToken: props.globalData.userOptions.personalAccessToken,
    })

    const [imageUrl] = Object.values(images.images)

    const imageContent = await fetch(imageUrl as string).then((r) => {
      return r.text()
    })

    const svgStringWithoutWidthHeight = await convertSVGToReactSVG({
      svgString: imageContent,
    })

    const svgContent = `import React from 'react'
  import { createSvgIcon } from '@mui/material'
  
  export default createSvgIcon(
   ${svgStringWithoutWidthHeight},
    '${props.figmaNode.name}',
  )
  `

    return { svgContent }
  } catch (error) {
    const svgContent = `import React from 'react'
    import { createSvgIcon } from '@mui/material'
    
    export default createSvgIcon(
      <svg width="174" height="174" viewBox="0 0 174 174" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="87" cy="87" r="87" fill="#FF0000"/>
      </svg>,
      '${props.figmaNode.name}',
    )`
    return { svgContent }
  }
}
