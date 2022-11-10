import roundColorValue from '../../roundColorValue.js'
import getRgbaFromObject from '../getRgbaFromObject/getRgbaFromObject.js'

export type GetLinearGradientFromFillProps = {
  gradientHandlePositions: any
  gradientStops: any
}

export default function getLinearGradientFromFill(props: GetLinearGradientFromFillProps) {
  console.log(props)
  // TODO fix deg
  const deg = `100.21deg`

  let css = `linear-gradient(${deg}, `

  props.gradientStops.forEach((fill, index) => {
    const rgba = getRgbaFromObject(fill.color)
    // TODO fix pos
    const pos = Math.round(fill.position * 100 * 100) / 100

    if (index > 0) css += ` `
    css += `${rgba.css} ${pos}%`
    if (index < props.gradientStops.length - 1) css += `,`
    if (index >= props.gradientStops.length - 1) css += `)`
  })

  return { css }
}
