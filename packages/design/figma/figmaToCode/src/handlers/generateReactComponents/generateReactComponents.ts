import * as changeCase from 'change-case'

import createFile from '../../utils/createFile.js'
import getImageFromImageRef from '../../utils/figma/figmaApi/getImageFromImageRef/getImageFromImageRef.js'
import { type GlobalDataProps } from '../../index.js'
import getIsContainer from '../../utils/getIsContainer/getIsContainer.js'

import getComponentStyles from './handlers/getComponentStyles/getComponentStyles.js'
import getSVGContent from './handlers/getSVGContent/getSVGContent.js'

export type GenerateReactComponentProps = {
  globalData: GlobalDataProps
  figmaNode: any
}

export default async function generateReactComponents(
  props: GenerateReactComponentProps,
) {
  await createComponentFile(props)

  if (props.figmaNode?.children) {
    for (const [, figmaNode] of Object.entries(props.figmaNode?.children)) {
      const componentNameUpper = changeCase
        .capitalCase(props.figmaNode.name)
        .replace(/\s/g, '')

      await generateReactComponents({
        figmaNode,
        globalData: {
          userOptions: {
            ...props.globalData.userOptions,
            outputDir: `${props.globalData.userOptions.outputDir}/${componentNameUpper}`,
          },
          rootFigmaNode: props.globalData.rootFigmaNode,
        },
      })
    }
  }
}

const createComponentFile = async (props: GenerateReactComponentProps) => {
  const componentNameUpper = changeCase
    .capitalCase(props.figmaNode.name)
    .replace(/\s/g, '')

  const sx = await getComponentStyles({
    figmaNode: props.figmaNode,
    type: props.figmaNode.type,
    parentComponent: props.figmaNode,
  })

  const getChildren = async () => {
    let imports = ''
    let comp = ''
    let localComps = ``

    if (props.figmaNode?.children) {
      for (const child of props.figmaNode?.children) {
        const isContainer = getIsContainer({ type: child.type })
        const isIcon = child.type === 'VECTOR'
        const childNameUpper = changeCase.capitalCase(child.name).replace(/\s/g, '')
        const childName = `${childNameUpper}${isIcon ? 'Icon' : ''}`
        const isText = child.type === 'TEXT'
        const isShape = child.type === 'RECTANGLE' || child.type === 'ELLIPSE'

        let childStyles = {
          string: '',
          raw: {} as any,
        }

        if (props.figmaNode.name === 'Rectanges') {
          console.log(props.figmaNode)
        }

        if (!isContainer) {
          const childStylesSx = await getComponentStyles({
            figmaNode: child,
            type: child.type,
            parentComponent: props.figmaNode,
          })

          childStyles = childStylesSx
        }

        // Imports
        if (isContainer) {
          imports += `import ${childName} from './${childNameUpper}/${childNameUpper}'\n`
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
        if (!isContainer) {
          // Text
          if (isText) {
            if (!imports.includes(`import Text from '@useweb/ui/Text'`)) {
              imports += `import Text from '@useweb/ui/Text'\n`
            }

            localComps += `
    const ${childName}Text = () => {
      return <Text text={"${child.characters.replace(/\n/g, '')}"} sx={${
              childStyles.string
            }} />
    }
    `
            comp += `<${childName}Text />`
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
              if (!imports.includes(`import Image from '@useweb/ui/Image'`)) {
                imports += `import Image from '@useweb/ui/Image'\n`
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
            }
          } else {
            localComps += `        
            const ${childName} = () => {
              return <Box data-id='${childName}' sx={${childStyles.string}}>
              ${childName}
              </Box>
            }`
          }
        }
      }
    }

    if (comp === '') {
      comp = props.figmaNode.name
    }

    return { imports, comp, localComps }
  }

  const children = await getChildren()

  let outputComponent = ''
  const isContainer = getIsContainer({ type: props.figmaNode.type })
  const isIcon = props.figmaNode.type === 'VECTOR'

  // Container
  if (isContainer) {
    outputComponent = `import React from 'react'
  import Box from '@useweb/ui/Box'

  ${children.imports}
  
  export default function ${componentNameUpper}() {
    return <Wrapper>${children.comp}</Wrapper>
  }
  
  const Wrapper = ({ children }) => {
    return (
      <Box data-id='${componentNameUpper}' sx={${sx.string}}>
        {children}
      </Box>
    )
  }

  ${children.localComps}

  `
  }

  // Icon
  if (isIcon) {
    outputComponent = await getSVGContent({
      figmaNode: props.figmaNode,
      personalAccessToken: props.globalData.userOptions.personalAccessToken,
      figmaFileId: props.globalData.userOptions.figmaFileId,
    })
  }

  if (isContainer || isIcon) {
    await createFile({
      filePath: `${props.globalData.userOptions.outputDir}/${componentNameUpper}/${componentNameUpper}.tsx`,
      fileContent: outputComponent,
      noTimestamp: true,
      overwrite: props.globalData.userOptions.overwrite,
    })
  }
}
