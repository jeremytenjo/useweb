import { type FigmaColorProps } from '../../../data/FigmaNodeProps.js'

export type GetRgbaFromObjectProps = { figmaColor: FigmaColorProps }

export default function getRgbaFromObject(props: GetRgbaFromObjectProps) {
  const getrgbacssvalue = (value) => {
    return Math.round(value * 255)
  }
  const rgba = `${getrgbacssvalue(props.figmaColor.r)}, ${getrgbacssvalue(
    props.figmaColor.g,
  )}, ${getrgbacssvalue(props.figmaColor.b)}, ${
    Math.ceil(props.figmaColor.a * 100) / 100
  }`

  const css = `rgba(${rgba})`

  return { css, rgba }
}
