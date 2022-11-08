import * as changeCase from 'change-case'

import createFile from '../../utils/createFile.js'

import getComponentStyles from './handlers/getComponentStyles/getComponentStyles.js'

export type GetOutputComponentProps = { figmaComponent: any; outpuDir: string }

export default function getOutputComponent(globalProps: GetOutputComponentProps) {
  const createComponents = (props: GetOutputComponentProps) => {
    createComponentFile({
      figmaComponent: props.figmaComponent,
      outpuDir: props.outpuDir,
    })

    props.figmaComponent?.children?.forEach((figmaComponent) => {
      if (figmaComponent?.children?.length) {
        getOutputComponent({
          figmaComponent,
          outpuDir: `${props.outpuDir}/${props.figmaComponent.name}`,
        })
      }
    })
  }

  createComponents({
    figmaComponent: globalProps.figmaComponent,
    outpuDir: globalProps.outpuDir,
  })
}

const createComponentFile = async (props: { figmaComponent: any; outpuDir: string }) => {
  const componentNameUpper = changeCase
    .capitalCase(props.figmaComponent.name)
    .replace(' ', '')

  const sx = await getComponentStyles({ figmaComponent: props.figmaComponent })

  if (props.figmaComponent.type === 'FRAME' || props.figmaComponent.type === 'GROUP') {
    const outputComponent = `import React from 'react'
  import Box from '@useweb/ui/Box'
  
  export default function ${componentNameUpper}() {
    return <Wrapper><div>children go here</div></Wrapper>
  }
  
  const Wrapper = ({ children }) => {
    return (
      <Box data-id='${componentNameUpper}' sx={${sx}}>
        {children}
      </Box>
    )
  }
  `

    // if (props.figmaComponent.name === 'FeedbackForm') {
    // console.log(props.figmaComponent)
    console.log(outputComponent)
    createFile({
      filePath: `${props.outpuDir}/${componentNameUpper}/${componentNameUpper}.tsx`,
      fileContent: outputComponent,
      noTimestamp: true,
      overwrite: true,
    })
    // }
  }
}
