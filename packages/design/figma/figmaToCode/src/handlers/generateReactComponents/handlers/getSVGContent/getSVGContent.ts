import fetch from 'node-fetch'

import convertSVGToReactSVG from '../../../../utils/convertSVGToReactSVG.js'

export type GetSvgContentProps = {
  figmaComponent: any
  personalAccessToken: string
  figmaFileId: string
}

export default async function getSVGContent(props: GetSvgContentProps) {
  try {
    const images: any = await fetch(
      `https://api.figma.com/v1/images/${props.figmaFileId}?ids=${props.figmaComponent.id}&format=svg`,
      {
        headers: {
          'X-FIGMA-TOKEN': props.personalAccessToken,
        },
      },
    ).then((d) => d.json())

    if (images.err) {
      throw new Error(images.err)
    }

    const [imageUrl] = Object.values(images.images)

    const imageContent = await fetch(imageUrl as string).then((r) => r.text())
    console.log(props.figmaComponent)

    const svgStringWithoutWidthHeight = await convertSVGToReactSVG({
      svgString: imageContent,
    })

    const svgContent = `import React from 'react'
  import { createSvgIcon } from '@mui/material'
  
  export default createSvgIcon(
   ${svgStringWithoutWidthHeight},
    '${props.figmaComponent.name}',
  )
  `

    return svgContent
  } catch (error) {
    throw new Error(error)
  }
}
