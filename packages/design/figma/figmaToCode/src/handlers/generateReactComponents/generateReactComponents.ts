import * as changeCase from 'change-case'

import createFile from '../../utils/createFile.js'

import getComponentStyles from './handlers/getComponentStyles/getComponentStyles.js'

export type GenerateReactComponentProps = { figmaComponent: any; outputDir: string }

export default function generateReactComponents(props: GenerateReactComponentProps) {
  createComponentFile({
    figmaComponent: props.figmaComponent,
    outputDir: props.outputDir,
  })

  props.figmaComponent?.children?.forEach((figmaComponent) => {
    const componentNameUpper = changeCase
      .capitalCase(props.figmaComponent.name)
      .replace(/\s/g, '')
    generateReactComponents({
      figmaComponent,
      outputDir: `${props.outputDir}/${componentNameUpper}`,
    })
  })
}

const createComponentFile = async (props: { figmaComponent: any; outputDir: string }) => {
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
          childStyles = await getComponentStyles({
            figmaComponent: child,
            type: child.type,
            parentComponent: props.figmaComponent,
          })
        }

        imports += `import ${childNameUpper} from './${childNameUpper}/${childNameUpper}'\n`
        comp += `<${childNameUpper} ${
          child.type === 'VECTOR' ? `sx={${childStyles}}` : ''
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
  if (props.figmaComponent.type === 'FRAME' || props.figmaComponent.type === 'GROUP') {
    outputComponent = `import React from 'react'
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
  }

  // Icon
  if (props.figmaComponent.type === 'VECTOR') {
    // console.log(props.figmaComponent)
    outputComponent = `import React from 'react'
    import { createSvgIcon } from '@mui/material'
    
    export default createSvgIcon(
      <svg viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <path
          d='M8 15C6.14348 15 4.36301 14.2625 3.05025 12.9497C1.7375 11.637 1 9.85652 1 8C1 6.14348 1.7375 4.36301 3.05025 3.05025C4.36301 1.7375 6.14348 1 8 1C9.85652 1 11.637 1.7375 12.9497 3.05025C14.2625 4.36301 15 6.14348 15 8C15 9.85652 14.2625 11.637 12.9497 12.9497C11.637 14.2625 9.85652 15 8 15ZM8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16V16Z'
          fill='#A5A5A5'
        />
        <path
          d='M8.92995 6.588L6.63995 6.875L6.55795 7.255L7.00795 7.338C7.30195 7.408 7.35995 7.514 7.29595 7.807L6.55795 11.275C6.36395 12.172 6.66295 12.594 7.36595 12.594C7.91095 12.594 8.54395 12.342 8.83095 11.996L8.91895 11.58C8.71895 11.756 8.42695 11.826 8.23295 11.826C7.95795 11.826 7.85795 11.633 7.92895 11.293L8.92995 6.588ZM8.99995 4.5C8.99995 4.76522 8.8946 5.01957 8.70706 5.20711C8.51952 5.39464 8.26517 5.5 7.99995 5.5C7.73474 5.5 7.48038 5.39464 7.29285 5.20711C7.10531 5.01957 6.99995 4.76522 6.99995 4.5C6.99995 4.23478 7.10531 3.98043 7.29285 3.79289C7.48038 3.60536 7.73474 3.5 7.99995 3.5C8.26517 3.5 8.51952 3.60536 8.70706 3.79289C8.8946 3.98043 8.99995 4.23478 8.99995 4.5Z'
          fill='#A5A5A5'
        />
      </svg>,
      'IconInfo',
    )
    `
  }

  // Text
  if (props.figmaComponent.type === 'TEXT') {
    outputComponent = `import React from 'react'
    import Text from '@useweb/ui/Text'

    export default function ${componentNameUpper}Text() {
      return <Text text={"${props.figmaComponent.characters.replace(
        /\n/g,
        '',
      )}"} sx={${sx}} />
    }
    `
  }

  createFile({
    filePath: `${props.outputDir}/${componentNameUpper}/${componentNameUpper}.tsx`,
    fileContent: outputComponent,
    noTimestamp: true,
    overwrite: true,
  })
}
