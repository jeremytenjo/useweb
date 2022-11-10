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
        const childNameUpper = changeCase.capitalCase(child.name).replace(/\s/g, '')
        let childStyles = ''

        if (child.type === 'VECTOR') {
          const tchildStylesSx = await getComponentStyles({
            figmaNode: child,
            type: child.type,
            parentComponent: props.figmaNode,
          })

          childStyles = tchildStylesSx.string
        }

        imports += `import ${childNameUpper}${
          child.type === 'VECTOR' ? 'Icon' : ''
        } from './${childNameUpper}/${childNameUpper}'\n`

        comp += `<${childNameUpper}${child.type === 'VECTOR' ? 'Icon' : ''} ${
          child.type === 'VECTOR'
            ? `sx={${childStyles}} viewBox='0 0 ${child.absoluteBoundingBox.width} ${child.absoluteBoundingBox.height}' `
            : ''
        } />\n`

        if (!getIsContainer({ type: child.type })) {
          localComps = `const hll = () => 'hollla'`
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
  const isText = props.figmaNode.type === 'TEXT'
  const isShape =
    props.figmaNode.type === 'RECTANGLE' || props.figmaNode.type === 'ELLIPSE'

  // React Component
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

  // Text
  if (isText) {
    outputComponent = `import React from 'react'
    import Text from '@useweb/ui/Text'

    export default function ${componentNameUpper}Text() {
      return <Text text={"${props.figmaNode.characters.replace(/\n/g, '')}"} sx={${
      sx.string
    }} />
    }
    `
  }

  // Shapes
  if (isShape) {
    const [fill] = props.figmaNode?.fills?.filter((f) => f.type === 'IMAGE') || []

    const { imageUrl } = await getImageFromImageRef({
      imageRef: fill?.imageRef,
      personalAccessToken: props.globalData.userOptions.personalAccessToken,
      figmaFileId: props.globalData.userOptions.figmaFileId,
    })

    // image
    if (imageUrl) {
      outputComponent = `import React from 'react'
      import Image from '@useweb/ui/Image'
      import Box from '@useweb/ui/Box'
    
      export default function ${componentNameUpper}() {
        return <Box data-id='${componentNameUpper}' sx={{
          '& img': ${sx.string}
        }}> 
        <Image src='${imageUrl}'  width={${sx?.raw?.width.replace(
        'px',
        '',
      )}} height={${sx?.raw?.height.replace(
        'px',
        '',
      )}} alt='${componentNameUpper}' unoptimized />
      </Box>
    }
      `
    }
  }

  // everything else
  if (outputComponent === '') {
    outputComponent = `import React from 'react'
    import Box from '@useweb/ui/Box'
  
    export default function ${componentNameUpper}() {
      return <Box data-id='${componentNameUpper}' sx={${sx.string}}>
      ${isShape ? '' : componentNameUpper}
      </Box>
    }

    `
  }

  await createFile({
    filePath: `${props.globalData.userOptions.outputDir}/${componentNameUpper}/${componentNameUpper}.tsx`,
    fileContent: outputComponent,
    noTimestamp: true,
    overwrite: props.globalData.userOptions.overwrite,
  })
}
