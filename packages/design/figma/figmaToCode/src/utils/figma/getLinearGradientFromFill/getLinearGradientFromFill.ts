import roundColorValue from '../../roundColorValue.js'
import getRgbaFromObject from '../getRgbaFromObject/getRgbaFromObject.js'

export type GetLinearGradientFromFillProps = {
  gradientHandlePositions: any
  gradientStops: any
}

export default function getLinearGradientFromFill(props: GetLinearGradientFromFillProps) {
  // TODO get css gradient
  console.log(props)
  let css = `linear-gradient(`

  props.gradientStops.forEach((fill, index) => {
    const rgba = getRgbaFromObject(fill.color)
    const POS = roundColorValue(fill.position, 100)

    if (index > 0) css += ` `
    css += `${rgba.css} ${POS}%`
    if (index < props.gradientStops.length - 1) css += `,`
    if (index >= props.gradientStops.length - 1) css += `)`
  })

  return { css }
}
