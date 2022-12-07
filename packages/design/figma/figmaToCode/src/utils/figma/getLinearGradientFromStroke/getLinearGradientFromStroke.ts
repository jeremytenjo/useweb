import getRgbaFromObject from '../getRgbaFromObject/getRgbaFromObject.js'

export type GetLinearGradientFromStrokeProps = {
  gradientHandlePositions: any
  gradientStops: any
}

export default function getLinearGradientFromStroke(
  props: GetLinearGradientFromStrokeProps,
) {
  let css = `linear-gradient(red, red), linear-gradient(to right, `

  props.gradientStops.forEach((fill, index) => {
    const rgba = getRgbaFromObject({ figmaColor: fill.color })

    if (index > 0) css += ` `
    css += `${rgba.css}`
    if (index < props.gradientStops.length - 1) css += `,`
    if (index >= props.gradientStops.length - 1) css += `)`
  })

  return { css }
}
