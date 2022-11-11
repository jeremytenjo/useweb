import * as changeCase from 'change-case'

import { type GlobalDataProps } from '../../../../index.js'
import getImageFromImageRef from '../../../../utils/figma/figmaApi/getImageFromImageRef/getImageFromImageRef.js'
import getRandomNumber from '../../../../utils/getRandomNumber/getRandomNumber.js'
import sanitizeComponentName from '../../../../utils/sanitizeComponentName/sanitizeComponentName.js'
import getComponentStyles from '../getComponentStyles/getComponentStyles.js'

export type GetChildrenComponentsProps = { figmaNode: any; globalData: GlobalDataProps }

export default async function getChildrenComponents(props: GetChildrenComponentsProps) {
  let npmPackageImports = ''
  let localImports = ''
  let comp = ''
  let localComps = ``

  const importedItems: string[] = []

  if (props.figmaNode?.children) {
    for (const child of props.figmaNode?.children) {
      const isIcon = child.type === 'VECTOR'
      const isText = child.type === 'TEXT'
      const isShape = child.type === 'RECTANGLE' || child.type === 'ELLIPSE'
      const childNameUpper = changeCase.capitalCase(child.name).replace(/\s/g, '')

      const childName = `${childNameUpper}${isIcon ? 'Icon' : ''}`
      const isContainerWithChildren = Boolean(child?.children?.length)

      let childStyles = {
        string: '',
        raw: {} as any,
      }

      if (!isContainerWithChildren) {
        const childStylesSx = await getComponentStyles({
          figmaNode: child,
          type: child.type,
          parentComponent: props.figmaNode,
        })

        childStyles = childStylesSx
      }

      // Imports
      if (isContainerWithChildren || isIcon) {
        localImports += `import ${childName} from './${childNameUpper}/${childNameUpper}'\n`
      }

      // Component Declarations
      if (!isText) {
        comp += `<${childName} ${
          isIcon
            ? `sx={${childStyles.string}} viewBox='0 0 ${child.absoluteBoundingBox.width} ${child.absoluteBoundingBox.height}' `
            : ''
        } />\n`
      }

      // Local Components
      if (!isContainerWithChildren) {
        // Text
        if (isText) {
          const uniqueName = importedItems.includes(childName)
            ? `${childName + getRandomNumber({})}`
            : childName
          const sanitizedChildName =
            sanitizeComponentName({ name: uniqueName }).substring(0, 20) + 'Text'
          if (!npmPackageImports.includes(`import Text from '@useweb/ui/Text'`)) {
            npmPackageImports += `import Text from '@useweb/ui/Text'\n`
          }
          if (importedItems.includes(childName)) {
            console.log({
              isU: importedItems.includes(childName),
              childName,
              uniqueName,
              sanitizedChildName,
            })
          }

          localComps += `
  const ${sanitizedChildName} = () => {
    return <Text text={"${child.characters.replace(/\n/g, '').trim()}"} sx={${
            childStyles.string
          }} />
  }
  `
          comp += `<${sanitizedChildName} />`
          importedItems.push(childName)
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
            if (!npmPackageImports.includes(`import Image from '@useweb/ui/Image'`)) {
              npmPackageImports += `import Image from '@useweb/ui/Image'\n`
            }

            localComps += `     
  
    const ${childName} = () => {
      return <Box data-id='${childName}' sx={{
        '& img': ${childStyles.string}
      }}> 
      <Image src='${imageUrl}'  width={${childStyles?.raw?.width.replace(
              'px',
              '',
            )}} height={${childStyles?.raw?.height.replace(
              'px',
              '',
            )}} alt='${childName}' unoptimized />
    </Box>
  }
    `
          } else {
            localComps += `        
            const ${childName} = () => {
              return <Box data-id='${childName}' sx={${childStyles.string || '{}'}}>
              ${childName}
              </Box>
            }`
          }
        }
      }
    }
  }

  if (comp === '') {
    comp = props.figmaNode.name
  }

  return { npmPackageImports, localImports, comp, localComps }
}
