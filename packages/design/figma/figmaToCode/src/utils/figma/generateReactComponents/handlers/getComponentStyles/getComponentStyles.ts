// import getRgbaFromObject from '../../../getRgbaFromObject/getRgbaFromObject.js'
// import getLinearGradientFromFill from '../../../getLinearGradientFromFill/getLinearGradientFromFill.js'
// import getIsContainer from '../../../../getIsContainer/getIsContainer.js'
import type FigmaNodeProps from '../../../../../data/FigmaNodeProps.js'
// import getIsShape from '../../../getIsShape/getIsShape.js'
// import getImageFromImageRef from '../../../figmaApi/getImageFromImageRef/getImageFromImageRef.js'
import { type GlobalDataProps } from '../../../../../generateCodeFromFigma/generateCodeFromFigma.js'
// import getColorTokenName from '../../../globalStyles/colors/getColorTokenName/getColorTokenName.js'

// import getDropShadow from './utils/getDropShadow/getDropShadow.js'

export type GetComponentStylesProps = {
  figmaNode: FigmaNodeProps
  parentComponent: FigmaNodeProps
  type: FigmaNodeProps['type']
  figmaNodeUrl?: string
  globalData: GlobalDataProps
}

export type GetComponentStylesReturn = {
  string: string
  raw: any
}

export default async function getComponentStyles(
  props: GetComponentStylesProps,
): Promise<GetComponentStylesReturn> {
  const componentStyles: any = props
  return { string: JSON.stringify({} || componentStyles), raw: {} || componentStyles }

  // const componentStyles: any = {}

  // const isContainer = getIsContainer({ type: props.type })
  // const isShape = getIsShape({ type: props.type })
  // const isIcon = props.type === 'VECTOR'

  // if (isContainer) {
  //   componentStyles.display = 'grid'
  // }

  // if (props.figmaNode.layoutMode === 'VERTICAL') {
  //   componentStyles.alignContent = 'start'
  // }

  // // make positoin relative if child is absolute
  // props.figmaNode?.children?.forEach((child) => {
  //   if (child.layoutPositioning === 'ABSOLUTE') {
  //     componentStyles.position = 'relative'
  //     componentStyles.overflow = 'hidden'
  //   }
  // })

  // for (const [key, value] of Object.entries(props.figmaNode)) {
  //   const styleValue: any = value

  //   if (key === 'style') {
  //     componentStyles.fontWeight = styleValue.fontWeight
  //     componentStyles.fontSize = styleValue.fontSize
  //     componentStyles.fontFamily = styleValue.fontFamily
  //     componentStyles.lineHeight = `${styleValue.lineHeightPx}px`
  //     componentStyles.textAlign =
  //       styleValue.textAlignVertical === 'CENTER' ? 'center' : 'left'
  //     componentStyles.textAlign =
  //       styleValue.textAlignHorizontal === 'CENTER' ? 'center' : 'left'
  //   }

  //   if (key.includes('counterAxisAlignItems')) {
  //     if (props.figmaNode.layoutMode === 'HORIZONTAL') {
  //       componentStyles.alignItems =
  //         styleValue === 'CENTER' ? 'center' : styleValue === 'MAX' ? 'end' : 'start'
  //       componentStyles.alignContent =
  //         styleValue === 'CENTER' ? 'center' : styleValue === 'MAX' ? 'end' : 'start'
  //     }

  //     if (props.figmaNode.layoutMode === 'VERTICAL') {
  //       componentStyles.justifyContent =
  //         styleValue === 'CENTER' ? 'center' : styleValue === 'MAX' ? 'end' : 'start'
  //       componentStyles.alignContent =
  //         props.figmaNode.primaryAxisAlignItems === 'SPACE_BETWEEN'
  //           ? 'space-between'
  //           : 'start'

  //       componentStyles.justifyItems = styleValue === 'CENTER' ? 'center' : 'start'
  //     }
  //   }

  //   if (key === 'strokes' && !isIcon) {
  //     styleValue.forEach((fillStyle) => {
  //       if (fillStyle.type === 'SOLID') {
  //         const borderColor = getRgbaFromObject({ figmaColor: fillStyle.color }).css
  //         const borderStyle = 'solid'

  //         componentStyles.borderWidth = `${props.figmaNode?.strokeWeight || 0}px`

  //         if (!props.figmaNode?.individualStrokeWeights) {
  //           componentStyles.borderStyle = borderStyle
  //           componentStyles.borderColor = borderColor
  //         }

  //         if (
  //           props.figmaNode?.individualStrokeWeights?.top &&
  //           props.figmaNode?.individualStrokeWeights?.top !== 0
  //         ) {
  //           componentStyles.borderTop = `${props.figmaNode?.individualStrokeWeights?.top}px ${borderStyle} ${borderColor}`
  //           componentStyles.borderTopStyle = borderStyle
  //         }

  //         if (
  //           props.figmaNode?.individualStrokeWeights?.right &&
  //           props.figmaNode?.individualStrokeWeights?.right !== 0
  //         ) {
  //           componentStyles.borderRight = `${props.figmaNode?.individualStrokeWeights?.right}px ${borderStyle} ${borderColor}`
  //           componentStyles.borderRightStyle = borderStyle
  //         }

  //         if (
  //           props.figmaNode?.individualStrokeWeights?.bottom &&
  //           props.figmaNode?.individualStrokeWeights?.bottom !== 0
  //         ) {
  //           componentStyles.borderBottom = `${props.figmaNode?.individualStrokeWeights?.bottom}px ${borderStyle} ${borderColor}`
  //           componentStyles.borderBottomStyle = borderStyle
  //         }

  //         if (
  //           props.figmaNode?.individualStrokeWeights?.left &&
  //           props.figmaNode?.individualStrokeWeights?.left !== 0
  //         ) {
  //           componentStyles.borderLeft = `${props.figmaNode?.individualStrokeWeights?.left}px ${borderStyle} ${borderColor}`
  //           componentStyles.borderLeftStyle = borderStyle
  //         }
  //       }
  //     })
  //   }

  //   if (key.includes('primaryAxisAlignItems')) {
  //     if (styleValue === 'SPACE_BETWEEN') {
  //       componentStyles.justifyContent = 'space-between'
  //     }

  //     if (props.figmaNode.layoutMode === 'HORIZONTAL') {
  //       if (styleValue === 'CENTER') {
  //         componentStyles.justifyContent = 'center'
  //       }
  //     }
  //   }

  //   if (key.includes('padding')) {
  //     componentStyles[key] = `${styleValue}px`

  //     if (props.figmaNode?.primaryAxisSizingMode === 'FIXED') {
  //       componentStyles.paddingTop = '0px'
  //       componentStyles.paddingBottom = '0px'
  //     }
  //   }

  //   if (key.includes('cornerRadius')) {
  //     componentStyles.borderRadius = `${styleValue}px`
  //   }

  //   if (key.includes('layoutMode')) {
  //     componentStyles.gridAutoFlow = styleValue === 'VERTICAL' ? 'row' : 'column'
  //   }

  //   if (key.includes('itemSpacing')) {
  //     if (props.figmaNode.primaryAxisAlignItems !== 'SPACE_BETWEEN') {
  //       componentStyles.gridGap = `${styleValue}px`
  //     }
  //   }

  //   if (key.includes('layoutPositioning')) {
  //     if (styleValue === 'ABSOLUTE') {
  //       componentStyles.position = 'absolute'

  //       // https://forum.figma.com/t/intuition-behind-absoluteboundingbox/3389/5
  //       componentStyles.left = `${
  //         props.figmaNode.absoluteBoundingBox.x -
  //         props.parentComponent.absoluteBoundingBox.x
  //       }px`

  //       componentStyles.top = `${
  //         props.figmaNode.absoluteBoundingBox.y -
  //         props.parentComponent.absoluteBoundingBox.y
  //       }px`
  //     }
  //   }

  //   if (
  //     key.includes('absoluteBoundingBox') &&
  //     (isContainer || props.type === 'VECTOR' || isShape)
  //   ) {
  //     let additionWidth = 0
  //     const hasTextChildren = props?.figmaNode?.children?.some((c) => c.type === 'TEXT')

  //     // prevent text from truncating
  //     if (hasTextChildren) {
  //       additionWidth = additionWidth + 1
  //     }

  //     const round = (num) => Math.round(num * 100 + Number.EPSILON) / 100
  //     componentStyles.width = `${round(styleValue.width + additionWidth)}px`
  //     componentStyles.height = `${round(styleValue.height)}px`
  //   }

  //   if (key.includes('backgroundColor')) {
  //     componentStyles.backgroundColor = getRgbaFromObject({ figmaColor: styleValue }).css
  //   }

  //   if (key.includes('effects')) {
  //     styleValue.forEach((effectStyle) => {
  //       if (effectStyle.type === 'BACKGROUND_BLUR') {
  //         componentStyles.backdropFilter = `blur(${effectStyle.radius / 2}px)`
  //       }

  //       if (effectStyle.type === 'DROP_SHADOW') {
  //         if (props.figmaNode.name === 'RectangleDropShadow') {
  //           componentStyles.boxShadow = getDropShadow({ effect: styleValue }).css
  //         }
  //       }
  //     })
  //   }

  //   if (key.includes('layoutAlign')) {
  //     if (styleValue === 'STRETCH') {
  //       componentStyles.width = '100%'
  //     }
  //   }

  //   if (key.includes('fills')) {
  //     await Promise.all(
  //       styleValue.map(async (fillStyle) => {
  //         if (fillStyle.color) {
  //           componentStyles.color = getRgbaFromObject({ figmaColor: fillStyle.color }).css
  //         }

  //         if (isShape || isContainer) {
  //           if (fillStyle.type === 'GRADIENT_LINEAR') {
  //             componentStyles.background = getLinearGradientFromFill({
  //               gradientHandlePositions: fillStyle.gradientHandlePositions,
  //               gradientStops: fillStyle.gradientStops,
  //             }).css
  //           }

  //           if (fillStyle.type === 'SOLID') {
  //             componentStyles.backgroundColor = getRgbaFromObject({
  //               figmaColor: fillStyle.color,
  //             }).css

  //             // // use to test color token matching
  //             // // https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=465%3A271&t=CN5Mq16X24M10ds0-0
  //             // if (props.figmaNode.name === 'Rectangle 708') {
  //             //   // rectangle fill style id is 432:493, get it from the global figma project styles
  //             //   const colorWithNameTest = getColorTokenName({
  //             //     figmaProjectStyles: props.globalData.figmaProjectData.styles,
  //             //     colorTokens: {},
  //             //     figmaColor: fillStyle.color,
  //             //     fillKey: props.figmaNode.styles.fill,
  //             //   })
  //             //   process.exit(0)
  //             // }
  //           }
  //         }

  //         if (fillStyle.type === 'IMAGE' && isIcon) {
  //           const { imageUrl } = await getImageFromImageRef({
  //             imageRef: fillStyle?.imageRef,
  //             personalAccessToken: props.globalData.userOptions.personalAccessToken,
  //             figmaFileId: props.globalData.userOptions.figmaFileId,
  //           })

  //           componentStyles.backgroundImage = `url("${imageUrl}")`
  //         }
  //       }),
  //     )
  //   }
  // }

  // return { string: JSON.stringify(componentStyles), raw: componentStyles }
}
