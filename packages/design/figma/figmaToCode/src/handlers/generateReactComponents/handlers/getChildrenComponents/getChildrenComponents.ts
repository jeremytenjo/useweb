import path from 'path'

import * as changeCase from 'change-case'

import { type GlobalDataProps } from '../../../../index.js'
import getImageFromImageRef from '../../../../utils/figma/figmaApi/getImageFromImageRef/getImageFromImageRef.js'
import sanitizeComponentName from '../../../../utils/sanitizeComponentName/sanitizeComponentName.js'
import getComponentStyles from '../getComponentStyles/getComponentStyles.js'
import getIsShape from '../../../../utils/figma/getIsShape/getIsShape.js'
import isFigmaNodeVisible from '../../../../utils/figma/isFigmaNodeVisible/isFigmaNodeVisible.js'
import type FigmaNodeProps from '../../../../data/FigmaNodeProps.js'

export type GetChildrenComponentsProps = {
  figmaNode: FigmaNodeProps
  globalData: GlobalDataProps
  wrapperName: string
  componentFilePath: string
  iconError: boolean
  iconSVG: string
  figmaNodeUrl?: string
}

export default async function getChildrenComponents(props: GetChildrenComponentsProps) {
  let npmPackageImports = ''
  let localImports = ''
  let comp = ''
  let localComps = ``

  const importedItems: string[] = []
  const textNodesInComponent: string[] = []

  if (props.figmaNode?.children) {
    for (const [index, child] of props.figmaNode?.children.entries()) {
      if (!isFigmaNodeVisible({ figmaNode: child }).isVisible) continue

      const isIcon = child.type === 'VECTOR'
      const isValidIcon = isIcon && !props.iconError
      const isText = child.type === 'TEXT'
      const isShape = getIsShape({ type: child.type })
      const childNameUpper = changeCase.capitalCase(child.name).replace(/\s/g, '')
      const childName = `${childNameUpper}${isIcon ? 'Icon' : ''}`
      const isContainerWithChildren = Boolean(child?.children?.length)

      const uniqueName =
        importedItems.includes(childName) || childName === props.wrapperName
          ? `${childName + index}`.replace(/-/g, '')
          : childName

      let childStyles = {
        string: '',
        raw: {} as any,
      }

      if (!isContainerWithChildren) {
        const childStylesSx = await getComponentStyles({
          figmaNode: child,
          type: child.type,
          parentComponent: props.figmaNode,
          figmaNodeUrl: props.figmaNodeUrl,
          globalData: props.globalData,
        })

        childStyles = childStylesSx
      }

      // Imports
      if (isContainerWithChildren) {
        localImports += `import ${uniqueName} from './containers/${childNameUpper}/${childNameUpper}'\n`
      }

      if (isValidIcon) {
        const outputDir = props.componentFilePath
        const iconPath = `${props.globalData.userOptions.iconsDir}/${childNameUpper}/${childNameUpper}`
        const iconImportPath = path.relative(outputDir, iconPath).replace('../', '')

        localImports += `import ${uniqueName} from '${iconImportPath}'\n`
      }

      // Component Declarations
      if (!isText) {
        comp += `<${uniqueName} ${
          isValidIcon
            ? `sx={${childStyles.string}} viewBox='0 0 ${child.absoluteBoundingBox.width} ${child.absoluteBoundingBox.height}' `
            : ''
        } />\n`
      }

      // Local Components
      if (!isContainerWithChildren) {
        // Text
        if (isText) {
          const isDuplicateTextName = textNodesInComponent.includes(childName)
          const affix = isDuplicateTextName ? index : ''
          const textName =
            sanitizeComponentName({ name: uniqueName }).substring(0, 20) + 'Text' + affix

          textNodesInComponent.push(childName)

          if (!npmPackageImports.includes(`import UsewebText from '@useweb/ui/Text'`)) {
            npmPackageImports += `import UsewebText from '@useweb/ui/Text'\n`
          }
          // https://stackoverflow.com/questions/10805125/how-to-remove-all-line-breaks-from-a-string
          const textContent = child.characters.replace(/[^\x20-\x7E]/gim, '').trim()

          localComps += `
  const ${textName} = () => {
    return <UsewebText text={"${textContent}"} sx={${childStyles.string}} />
  }
  `
          comp += `<${textName} />`
        }

        // Shapes
        else if (isShape) {
          const [fill] = child?.fills?.filter((f) => f.type === 'IMAGE') || []

          const { imageUrl } = await getImageFromImageRef({
            imageRef: fill?.imageRef,
            personalAccessToken: props.globalData.userOptions.personalAccessToken,
            figmaFileId: props.globalData.userOptions.figmaFileId,
          })

          // image
          if (imageUrl) {
            if (
              !npmPackageImports.includes(`import UsewebImage from '@useweb/ui/Image'`)
            ) {
              npmPackageImports += `import UsewebImage from '@useweb/ui/Image'\n`
            }

            localComps += `     
  
    const ${uniqueName} = () => {
      return <Box data-id='${uniqueName}' sx={{
        '& img': ${childStyles.string}
      }}> 
      <UsewebImage src='${imageUrl}'  width={${childStyles?.raw?.width.replace(
              'px',
              '',
            )}} height={${childStyles?.raw?.height.replace(
              'px',
              '',
            )}} alt='${uniqueName}' unoptimized />
    </Box>
  }
    `
          } else {
            localComps += `        
            const ${uniqueName} = () => {
              return <Box data-id='${uniqueName}' sx={${childStyles.string || '{}'}}>
              ${uniqueName}
              </Box>
            }`
          }
        }
      }
      importedItems.push(uniqueName)
    }
  }

  if (comp === '') {
    comp = props.figmaNode.name
  }

  return { npmPackageImports, localImports, comp, localComps }
}
