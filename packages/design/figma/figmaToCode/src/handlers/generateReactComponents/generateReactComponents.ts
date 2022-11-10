import * as changeCase from 'change-case'

import createFile from '../../utils/createFile.js'
import getImageFromImageRef from '../../utils/figma/figmaApi/getImageFromImageRef/getImageFromImageRef.js'

import getComponentStyles from './handlers/getComponentStyles/getComponentStyles.js'
import getSVGContent from './handlers/getSVGContent/getSVGContent.js'

export type GenerateReactComponentProps = {
  figmaComponent: any
  outputDir: string
  personalAccessToken: string
  figmaFileId: string
}

export default async function generateReactComponents(
  props: GenerateReactComponentProps,
) {
  await createComponentFile(props)

  if (props.figmaComponent?.children) {
    for (const [, figmaComponent] of Object.entries(props.figmaComponent?.children)) {
      const componentNameUpper = changeCase
        .capitalCase(props.figmaComponent.name)
        .replace(/\s/g, '')

      await generateReactComponents({
        figmaComponent,
        outputDir: `${props.outputDir}/${componentNameUpper}`,
        personalAccessToken: props.personalAccessToken,
        figmaFileId: props.figmaFileId,
      })
    }
  }
}

const createComponentFile = async (props: GenerateReactComponentProps) => {
  const componentNameUpper = changeCase
    .capitalCase(props.figmaComponent.name)
    .replace(/\s/g, '')

  const sx = await getComponentStyles({
    figmaComponent: props.figmaComponent,
    type: props.figmaComponent.type,
    parentComponent: props.figmaComponent,
  })

  const getChildren = async () => {
    let imports = ''
    let comp = ''

    if (props.figmaComponent?.children) {
      for (const child of props.figmaComponent?.children) {
        const childNameUpper = changeCase.capitalCase(child.name).replace(/\s/g, '')
        let childStyles = ''

        if (child.type === 'VECTOR') {
          const tchildStylesSx = await getComponentStyles({
            figmaComponent: child,
            type: child.type,
            parentComponent: props.figmaComponent,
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
      }
    }

    if (comp === '') {
      comp = props.figmaComponent.name
    }

    return { imports, comp }
  }

  const children = await getChildren()

  let outputComponent = ''

  // React Component
  if (
    props.figmaComponent.type === 'FRAME' ||
    props.figmaComponent.type === 'GROUP' ||
    props.figmaComponent.type === 'INSTANCE'
  ) {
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
  `
  }

  // Icon
  if (props.figmaComponent.type === 'VECTOR') {
    outputComponent = await getSVGContent({
      figmaComponent: props.figmaComponent,
      personalAccessToken: props.personalAccessToken,
      figmaFileId: props.figmaFileId,
    })
  }

  // Text
  if (props.figmaComponent.type === 'TEXT') {
    outputComponent = `import React from 'react'
    import Text from '@useweb/ui/Text'

    export default function ${componentNameUpper}Text() {
      return <Text text={"${props.figmaComponent.characters.replace(/\n/g, '')}"} sx={${
      sx.string
    }} />
    }
    `
  }

  // Shapes
  if (
    props.figmaComponent.type === 'RECTANGLE' ||
    props.figmaComponent.type === 'ELLIPSE'
  ) {
    const [fill] = props.figmaComponent?.fills?.filter((f) => f.type === 'IMAGE') || []

    const { imageUrl } = await getImageFromImageRef({
      imageRef: fill?.imageRef,
      personalAccessToken: props.personalAccessToken,
      figmaFileId: props.figmaFileId,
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

  // TODO handle button

  // everything else
  if (outputComponent === '') {
    outputComponent = `import React from 'react'
    import Box from '@useweb/ui/Box'
  
    export default function ${componentNameUpper}() {
      return <Box data-id='${componentNameUpper}' sx={${sx.string}}>
      ${componentNameUpper}
      </Box>
    }

    `
  }

  await createFile({
    filePath: `${props.outputDir}/${componentNameUpper}/${componentNameUpper}.tsx`,
    fileContent: outputComponent,
    noTimestamp: true,
    overwrite: true,
  })
}
