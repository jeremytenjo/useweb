import path from 'path'

import { type GlobalDataProps } from '../../../../../generateCodeFromFigma/generateCodeFromFigma.js'
import getImageFromImageRef from '../../../figmaApi/getImageFromImageRef/getImageFromImageRef.js'
import getComponentStyles from '../getComponentStyles/getComponentStyles.js'
import getIsShape from '../../../getIsShape/getIsShape.js'
import isFigmaNodeVisible from '../../../isFigmaNodeVisible/isFigmaNodeVisible.js'
import type FigmaNodeProps from '../../../../../data/FigmaNodeProps.js'
import getComponentWasCreatedInCommonComponents from '../../../../getComponentWasCreatedInCommonComponents/getComponentWasCreatedInCommonComponents.js'
import genComponentName from '../../utils/genComponentName/genComponentName.js'
import getUsewebComponentTags from '../../utils/usewebComps/getUsewebComponentTags/getUsewebComponentTags.js'
import getUsewebComponent from '../../utils/getUsewebComponent/getUsewebComponent.js'
import getIsComponentInLibFolder from '../../../../getIsComponentInLibFolder/getIsComponentInLibFolder.js'

export type GetChildrenComponentsProps = {
  figmaNode: FigmaNodeProps
  globalData: GlobalDataProps
  wrapperName: string
  componentFilePath: string
  figmaNodeUrl?: string
}

export default async function getChildrenComponents(props: GetChildrenComponentsProps) {
  let npmPackageImports = ''
  let localChildImports = ''
  let localParentImports = ''
  let comp = ''
  let localComps = ``

  const importedItems: string[] = []
  const textNodesInComponent: string[] = []

  if (props.figmaNode?.children) {
    for (const [index, figmaNodeChild] of props.figmaNode?.children.entries() as any) {
      const child: FigmaNodeProps = figmaNodeChild

      if (!isFigmaNodeVisible({ figmaNode: child }).isVisible) continue

      const isIcon = child.type === 'VECTOR'
      const isText = child.type === 'TEXT'
      const isShape = getIsShape({ type: child.type })
      const childNameUpper = genComponentName({ name: child.name }).componentName
      const childName = `${childNameUpper}${isIcon ? 'Icon' : ''}`
      const linkImportStatement = `import UsewebLink from '@useweb/ui/Link'`
      const isContainerWithChildren = Boolean(child?.children?.length)
      const isRepeatedComponent =
        importedItems.includes(childName) || childName === props.wrapperName
      const uniqueName = isRepeatedComponent
        ? `${childName + index}`.replace(/-/g, '')
        : childName
      // TODO import from lib if child name is in outputComponentsDir
      const isComponentInLibFolder = await getIsComponentInLibFolder({
        name: childName,
        globalData: props.globalData,
      })

      if (isComponentInLibFolder.isComponentInLibFolder) {
        console.log(isComponentInLibFolder)
        console.log(childName)
      }

      importedItems.push(uniqueName)

      const usewebComponent = await getUsewebComponent({
        figmaNode: child,
        name: uniqueName,
        comp,
        npmPackageImports,
        globalData: props.globalData,
      })

      if (usewebComponent.isUsewebComponent) {
        usewebComponent.npmPackageImports &&
          (npmPackageImports += usewebComponent.npmPackageImports)
        usewebComponent.comp && (comp += usewebComponent.comp)
        continue
      }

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

      // Common Components
      const { componentWasCreatedInCommonComponents } =
        getComponentWasCreatedInCommonComponents({
          globalData: props.globalData,
          componentName: childNameUpper,
        })

      if (
        componentWasCreatedInCommonComponents &&
        !isText &&
        !isIcon &&
        (child.type === 'COMPONENT' || child.type === 'INSTANCE')
      ) {
        if (isRepeatedComponent) {
          comp += `<${childName} />\n`
          continue
        } else {
          const outputPagesDir = props.componentFilePath
          const commonComponentPath = `${props.globalData.userOptions.outputComponentsDir}/${childName}/${childName}`
          const commonComponentImportPath = path
            .relative(outputPagesDir, commonComponentPath)
            .replace('../', '')
          localParentImports += `import ${childName} from '${commonComponentImportPath}'\n`
          comp += `<${childName} />\n`
          continue
        }
      }

      // Containers
      if (isContainerWithChildren) {
        localChildImports += `import ${uniqueName} from './containers/${childNameUpper}/${childNameUpper}'\n`
        comp += `<${uniqueName} />\n`
        continue
      }

      // Icons
      if (isIcon) {
        const outputPagesDir = props.componentFilePath
        const iconPath = `${props.globalData.userOptions.outputIconsDir}/${childNameUpper}/${childNameUpper}`
        const iconImportPath = path.relative(outputPagesDir, iconPath).replace('../', '')
        const isLink = uniqueName.toLowerCase().includes('link')
        let wrapperOpenTag = ''
        let wrapperOpenClose = ''

        if (isLink) {
          if (!npmPackageImports.includes(`${linkImportStatement}`)) {
            npmPackageImports += `${linkImportStatement}\n`
          }
          const usewebIconButtonName = 'UsewebIconButton'
          if (
            !npmPackageImports.includes(
              `import ${usewebIconButtonName} from '@useweb/ui/IconButton'`,
            )
          ) {
            npmPackageImports += `import ${usewebIconButtonName} from '@useweb/ui/IconButton'\n`
          }
          const wrapperComponent = getUsewebComponentTags({
            name: 'Link',
            match: uniqueName,
            formatHrefText: ({ hrefText }) => hrefText.replace('icon', ''),
            childWrapperOpenTag: `<${usewebIconButtonName} name='${uniqueName}'>`,
            childWrapperCloseTag: `</${usewebIconButtonName}>`,
          })
          wrapperOpenTag = wrapperComponent.openTag
          wrapperOpenClose = wrapperComponent.closeTag
        }

        localParentImports += `import ${uniqueName} from '${iconImportPath}'\n`
        comp += `${wrapperOpenTag}<${uniqueName} sx={${childStyles.string}} viewBox='0 0 ${child.absoluteBoundingBox.width} ${child.absoluteBoundingBox.height}' />${wrapperOpenClose}\n`

        continue
      }

      // Local Components
      if (!isContainerWithChildren) {
        // Text
        if (isText) {
          const isDuplicateTextName = textNodesInComponent.includes(childName)
          const affix = isDuplicateTextName ? index : ''
          const textName =
            uniqueName.replace(/^[0-9]+/g, '').substring(0, 20) + 'Text' + affix
          // https://stackoverflow.com/questions/10805125/how-to-remove-all-line-breaks-from-a-string
          const textContent = child.characters.replace(/[^\x20-\x7E]/gim, '').trim()
          const isLink = childName.toLowerCase().includes('link')

          textNodesInComponent.push(childName)

          if (!npmPackageImports.includes(`import UsewebText from '@useweb/ui/Text'`)) {
            npmPackageImports += `import UsewebText from '@useweb/ui/Text'\n`
          }

          if (isLink) {
            if (!npmPackageImports.includes(`${linkImportStatement}`)) {
              npmPackageImports += `${linkImportStatement}\n`
            }
          }

          const wrapperComponent = getUsewebComponentTags({
            name: 'Link',
            match: childName,
          })

          localComps += `
  const ${textName} = () => {
    return ${wrapperComponent.openTag}<UsewebText text={${'`'}${textContent}${'`'}} sx={${
            childStyles.string
          }} />${wrapperComponent.closeTag}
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
            const imageImportStatement = `import UsewebImage from '@useweb/ui/Image'`
            if (!npmPackageImports.includes(`${imageImportStatement}`)) {
              npmPackageImports += `${imageImportStatement}\n`
            }

            localComps += `     
  
    const ${uniqueName} = () => {
      return <UsewebBox data-id='${uniqueName}' sx={{
        '& img': ${childStyles.string}
      }}> 
      <UsewebImage src='${imageUrl}'  width={${childStyles?.raw?.width?.replace(
              /(px|%)/,
              '',
            )}} height={${childStyles?.raw?.height?.replace(
              /(px|%)/,
              '',
            )}} alt='${uniqueName}' unoptimized />
    </UsewebBox>
  }
    `
            comp += `<${uniqueName} />\n`
          } else {
            localComps += `        
            const ${uniqueName} = () => {
              return <UsewebBox data-id='${uniqueName}' sx={${
              childStyles.string || '{}'
            }}></UsewebBox>
            }`
            comp += `<${uniqueName} />\n`
          }
        }
      }
    }
  }

  if (comp === '') {
    comp = props.figmaNode.name
  }

  return { npmPackageImports, localChildImports, comp, localComps, localParentImports }
}
