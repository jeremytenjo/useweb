import roundColorValue from '../../roundColorValue.js'

export type GetLinearGradientFromFillProps = {
  gradientHandlePositions: any
  gradientStops: any
}

export default function getLinearGradientFromFill(props: GetLinearGradientFromFillProps) {
  // TODO get css gradient
  console.log(props)
  let css = `linear-gradient(`

  props.gradientStops.forEach((fill, index) => {
    const R = roundColorValue(fill.color.r, 255)
    const G = roundColorValue(fill.color.g, 255)
    const B = roundColorValue(fill.color.b, 255)
    const A = Math.ceil(fill.color.a * 100) / 100
    const POS = roundColorValue(fill.position, 100)

    if (index > 0) css += ` `
    css += `rgba(${R}, ${G}, ${B}, ${A}) ${POS}%`
    if (index < props.gradientStops.length - 1) css += `,`
    if (index >= props.gradientStops.length - 1) css += `)`
  })

  return { css }
}
