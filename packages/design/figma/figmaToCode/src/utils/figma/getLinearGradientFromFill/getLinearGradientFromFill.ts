import getRgbaFromObject from '../getRgbaFromObject/getRgbaFromObject.js'

export type GetLinearGradientFromFillProps = {
  gradientHandlePositions: any
  gradientStops: any
}

export default function getLinearGradientFromFill(props: GetLinearGradientFromFillProps) {
  // limitation, figma api does not return deg
  // https://forum.figma.com/t/get-linear-gradient-degrees-from-rest-api/32879
  const deg = `0deg`
  let css = `linear-gradient(${deg}, `

  props.gradientStops.forEach((fill, index) => {
    const rgba = getRgbaFromObject({ figmaColor: fill.color })
    const pos = Math.round(fill.position * 100 * 100) / 100

    if (index > 0) css += ` `
    css += `${rgba.css} ${pos}%`
    if (index < props.gradientStops.length - 1) css += `,`
    if (index >= props.gradientStops.length - 1) css += `)`
  })

  return { css }
}
