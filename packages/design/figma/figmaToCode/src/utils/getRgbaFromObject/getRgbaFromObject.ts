export type GetRgbaFromObjectProps = { r: number; g: number; b: number; a: number }

export default function getRgbaFromObject(props: GetRgbaFromObjectProps) {
  const getrgbacssvalue = (value) => Math.round(value * 255)

  const css = `rgba(${getrgbacssvalue(props.r)}, ${getrgbacssvalue(
    props.g,
  )}, ${getrgbacssvalue(props.b)}, ${Math.ceil(props.a * 100) / 100})`

  return { css }
}
