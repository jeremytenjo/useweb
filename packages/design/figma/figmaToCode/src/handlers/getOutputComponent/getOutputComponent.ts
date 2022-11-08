import * as changeCase from 'change-case'

import createFile from '../../utils/createFile.js'

import getComponentStyles from './handlers/getComponentStyles/getComponentStyles.js'

export type GetOutputComponentProps = { figmaComponent: any; outpuDir: string }

export default function getOutputComponent(props: GetOutputComponentProps) {
  createComponentFile({
    figmaComponent: props.figmaComponent,
    outpuDir: props.outpuDir,
  })

  props.figmaComponent?.children?.forEach((figmaComponent) => {
    getOutputComponent({
      figmaComponent,
      outpuDir: `${props.outpuDir}/${props.figmaComponent.name}`,
    })
  })
}

const createComponentFile = async (props: { figmaComponent: any; outpuDir: string }) => {
  const componentNameUpper = changeCase
    .capitalCase(props.figmaComponent.name)
    .replace(/ /g, '')

  // console.log(props.figmaComponent.type)

  if (props.figmaComponent.type === 'FRAME' || props.figmaComponent.type === 'GROUP') {
    const getChildren = () => {
      let imports = ''
      let comp = ''

      props.figmaComponent.children.map((child) => {
        if (child.type === 'FRAME') {
          const childNameUpper = changeCase.capitalCase(child.name).replace(/ /g, '')

          imports += `import ${childNameUpper} from './${childNameUpper}/${childNameUpper}'\n`
          comp += `<${childNameUpper} />\n`
        }
      })

      if (comp === '') {
        comp = props.figmaComponent.name
      }

      return { imports, comp }
    }

    const children = getChildren()

    const sx = await getComponentStyles({ figmaComponent: props.figmaComponent })

    const outputComponent = `import React from 'react'
  import Box from '@useweb/ui/Box'

  ${children.imports}
  
  export default function ${componentNameUpper}() {
    return <Wrapper>${children.comp}</Wrapper>
  }
  
  const Wrapper = ({ children }) => {
    return (
      <Box data-id='${componentNameUpper}' sx={${sx}}>
        {children}
      </Box>
    )
  }
  `

    createFile({
      filePath: `${props.outpuDir}/${componentNameUpper}/${componentNameUpper}.tsx`,
      fileContent: outputComponent,
      noTimestamp: true,
      overwrite: true,
    })
  }
}
