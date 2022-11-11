import getRgbaFromObject from '../../../../../../utils/figma/getRgbaFromObject/getRgbaFromObject.js'

export type GetDropShadowProps = {
  effect: {
    type: string
    visible: boolean
    color: {
      r: number
      g: number
      b: number
      a: number
    }
    blendMode: string
    offset: {
      x: number
      y: number
    }
    radius: number
    spread: number
    showShadowBehindNode: boolean
  }[]
}

export default function getDropShadow(props: GetDropShadowProps) {
  console.log(props.effect)
  const css = props.effect
    .map((e) => {
      const shadow = `${e.offset.x || 0}px ${e.offset.y || 0}px ${e.radius || 0}px ${
        e.spread || 0
      }px ${getRgbaFromObject(e.color).css}`
      return shadow
    })
    .join(',')

  return { css }
}
