import getRgbaFromObject from '../../../../utils/figma/getRgbaFromObject/getRgbaFromObject.js'
import getLinearGradientFromFill from '../../../../utils/figma/getLinearGradientFromFill/getLinearGradientFromFill.js'
import getIsContainer from '../../../../utils/getIsContainer/getIsContainer.js'
import type FigmaNodesTypes from '../../../../data/FigmaNodesTypes.js'
import getIsShape from '../../../../utils/figma/getIsShape/getIsShape.js'
import getLinearGradientFromStroke from '../../../../utils/figma/getLinearGradientFromStroke/getLinearGradientFromStroke.js'

import getDropShadow from './utils/getDropShadow/getDropShadow.js'

export type GetComponentStylesProps = {
  figmaNode: any
  parentComponent: any
  type: FigmaNodesTypes
  figmaNodeUrl?: string
}

export type GetComponentStylesReturn = {
  string: string
  raw: any
}

export default async function getComponentStyles(
  props: GetComponentStylesProps,
): Promise<GetComponentStylesReturn> {
  const componentStyles: any = {}

  const isContainer = getIsContainer({ type: props.type })
  const isShape = getIsShape({ type: props.type })

  if (isContainer) {
    componentStyles.display = 'grid'
  }

  // make positoin relative if child is absolute
  props.figmaNode?.children?.forEach((child) => {
    if (child.layoutPositioning === 'ABSOLUTE') {
      componentStyles.position = 'relative'
    }
  })

  for (const [key, value] of Object.entries(props.figmaNode)) {
    const styleValue: any = value

    if (key === 'style') {
      componentStyles.fontWeight = styleValue.fontWeight
      componentStyles.fontSize = styleValue.fontSize
      componentStyles.textAlign =
        styleValue.textAlignVertical === 'CENTER' ? 'center' : 'left'
      componentStyles.fontFamily = styleValue.fontFamily
      componentStyles.lineHeight = `${styleValue.lineHeightPx}px`
    }

    if (key.includes('counterAxisAlignItems')) {
      componentStyles.justifyContent =
        styleValue === 'CENTER' ? 'center' : styleValue === 'MAX' ? 'end' : 'start'

      if (props.figmaNode.layoutMode === 'HORIZONTAL') {
        componentStyles.alignItems =
          styleValue === 'CENTER' ? 'center' : styleValue === 'MAX' ? 'end' : 'start'
        componentStyles.alignContent =
          styleValue === 'CENTER' ? 'center' : styleValue === 'MAX' ? 'end' : 'start'
      }

      if (props.figmaNode.layoutMode === 'VERTICAL') {
        componentStyles.alignContent =
          props.figmaNode.primaryAxisAlignItems === 'SPACE_BETWEEN'
            ? 'space-between'
            : 'start'
      }
    }

    if (key.includes('strokes')) {
      styleValue.forEach((fillStyle) => {
        if (fillStyle.type === 'SOLID') {
          componentStyles.borderColor = getRgbaFromObject(fillStyle.color).css
          componentStyles.borderWidth = `${props.figmaNode?.strokeWeight || 0}px`
        }

        if (fillStyle.type === 'GRADIENT_LINEAR') {
          // componentStyles.borderStyle = 'solid'
          // componentStyles.borderWidth = `${props.figmaNode?.strokeWeight || 0}px`
          // componentStyles.borderColor = 'transparent'
          // componentStyles.backgroundImage = getLinearGradientFromStroke({
          //   gradientHandlePositions: fillStyle.gradientHandlePositions,
          //   gradientStops: fillStyle.gradientStops,
          // }).css
          // componentStyles.backgroundOrigin = 'border-box'
          // componentStyles.backgroundClip = 'content-box, border-box'
        }
      })
    }

    if (key.includes('primaryAxisAlignItems')) {
      if (styleValue === 'SPACE_BETWEEN') {
        componentStyles.justifyContent = 'space-between'
      }
    }

    if (key.includes('padding')) {
      componentStyles[key] = `${styleValue}px`

      if (props.figmaNode?.primaryAxisSizingMode === 'FIXED') {
        componentStyles.paddingTop = '0px'
        componentStyles.paddingBottom = '0px'
      }
    }

    if (key.includes('cornerRadius')) {
      componentStyles.borderRadius = `${styleValue}px`
    }

    if (key.includes('layoutMode')) {
      componentStyles.gridAutoFlow = styleValue === 'VERTICAL' ? 'row' : 'column'
    }

    if (key.includes('itemSpacing')) {
      if (props.figmaNode.primaryAxisAlignItems !== 'SPACE_BETWEEN') {
        componentStyles.gridGap = `${styleValue}px`
      }
    }

    if (key.includes('layoutPositioning')) {
      if (styleValue === 'ABSOLUTE') {
        componentStyles.position = 'absolute'

        // https://forum.figma.com/t/intuition-behind-absoluteboundingbox/3389/5
        componentStyles.left = `${
          props.figmaNode.absoluteBoundingBox.x -
          props.parentComponent.absoluteBoundingBox.x
        }px`

        componentStyles.top = `${
          props.figmaNode.absoluteBoundingBox.y -
          props.parentComponent.absoluteBoundingBox.y
        }px`
      }
    }

    if (
      key.includes('absoluteBoundingBox') &&
      (isContainer || props.type === 'VECTOR' || isShape)
    ) {
      let additionWidth = 0
      const hasTextChildren = props?.figmaNode?.children?.some((c) => c.type === 'TEXT')

      // prevent text from truncating
      if (hasTextChildren) {
        additionWidth = additionWidth + 1
      }

      const round = (num) => Math.round(num * 100 + Number.EPSILON) / 100
      componentStyles.width = `${round(styleValue.width + additionWidth)}px`
      componentStyles.height = `${round(styleValue.height)}px`
    }

    if (key.includes('backgroundColor')) {
      componentStyles.backgroundColor = getRgbaFromObject(styleValue).css
    }

    if (key.includes('effects')) {
      styleValue.forEach((effectStyle) => {
        if (effectStyle.type === 'BACKGROUND_BLUR') {
          componentStyles.backdropFilter = `blur(${effectStyle.radius / 2}px)`
        }

        if (effectStyle.type === 'DROP_SHADOW') {
          if (props.figmaNode.name === 'RectangleDropShadow') {
            componentStyles.boxShadow = getDropShadow({ effect: styleValue }).css
          }
        }
      })
    }

    if (key.includes('layoutAlign')) {
      if (styleValue === 'STRETCH') {
        componentStyles.width = '100%'
      }
    }

    if (key.includes('fills')) {
      styleValue.forEach((fillStyle) => {
        if (fillStyle.color) {
          componentStyles.color = getRgbaFromObject(fillStyle.color).css
        }

        if (isShape || isContainer) {
          if (fillStyle.type === 'GRADIENT_LINEAR') {
            componentStyles.background = getLinearGradientFromFill({
              gradientHandlePositions: fillStyle.gradientHandlePositions,
              gradientStops: fillStyle.gradientStops,
            }).css
          }

          if (fillStyle.type === 'SOLID') {
            componentStyles.backgroundColor = getRgbaFromObject(fillStyle.color).css
          }
        }
      })
    }
  }

  return { string: JSON.stringify(componentStyles), raw: componentStyles }
}
