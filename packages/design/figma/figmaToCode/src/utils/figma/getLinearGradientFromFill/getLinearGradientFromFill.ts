import roundColorValue from '../../roundColorValue.js'
import getRgbaFromObject from '../getRgbaFromObject/getRgbaFromObject.js'

export type GetLinearGradientFromFillProps = {
  gradientHandlePositions: any
  gradientStops: any
}

export default function getLinearGradientFromFill(props: GetLinearGradientFromFillProps) {
  // TODO fix deg and end %
  console.log(props)
  let css = `linear-gradient(100.21deg, `

  props.gradientStops.forEach((fill, index) => {
    const rgba = getRgbaFromObject(fill.color)
    const POS = roundColorValue(fill.position, 100)

    if (index > 0) css += ` `
    css += `${rgba.css} ${POS}%`
    if (index < props.gradientStops.length - 1) css += `,`
    if (index >= props.gradientStops.length - 1) css += ` 86.51%)`
  })

  return { css }
}
