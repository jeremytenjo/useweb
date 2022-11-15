import fetch from 'node-fetch'

import { type GlobalDataProps } from '../../../../index.js'
import convertSVGToReactSVG from '../../../../utils/convertSVGToReactSVG.js'
import type FigmaNodeProps from '../../../../data/FigmaNodeProps.js'

export type GetSvgContentProps = {
  figmaNode: FigmaNodeProps
  figmaFileId: string
  globalData: GlobalDataProps
}

export default async function getSVGContent(props: GetSvgContentProps) {
  try {
    const images: any = await fetch(
      `https://api.figma.com/v1/images/${props.figmaFileId}?ids=${props.figmaNode.id}&format=svg`,
      {
        headers: {
          'X-FIGMA-TOKEN': props.globalData.userOptions.personalAccessToken,
        },
      },
    ).then((d) => d.json())

    if (images.err) {
      throw new Error(images.err)
    }

    const [imageUrl] = Object.values(images.images)

    const imageContent = await fetch(imageUrl as string).then((r) => r.text())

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
    return { error, svgContent: '' }
  }
}
