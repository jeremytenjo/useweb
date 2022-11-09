import * as changeCase from 'change-case'

import createFile from '../../utils/createFile.js'

export type CreateStorybookStoryProps = {
  outputDir: string
  figmaPage: any
  storyTitle: string
}

export default async function createStorybookStory(props: CreateStorybookStoryProps) {
  const figmaPageName = changeCase.capitalCase(props.figmaPage.name).replace(/\s/g, '')

  console.log(props)
  let imports = ''
  let comp = ''

  if (props.figmaPage?.children) {
    for (const child of props.figmaPage?.children) {
      const childNameUpper = changeCase.capitalCase(child.name).replace(/\s/g, '')

      imports += `import ${childNameUpper}Component from './${figmaPageName}/${childNameUpper}/${childNameUpper}'\n`
      comp += `export const ${childNameUpper} = {
        render: () => {
          return (
            <>
              <PixelPerfect
                assets={[
                  {
                    width: 0,
                    url: '',
                  },
                ]}
              />
              <${childNameUpper}Component />
            </>
          )
        },
      }\n`
    }
  }

  const storyFilePath = `${props.outputDir}/figmaToCode.stories.tsx`
  const storyFileContent = `//https://storybook.js.org/docs/react/writing-docs/docs-page
  import React from 'react'
  import PixelPerfect from '@useweb/pixel-perfect'
  
  ${imports}
  
  export default {
    title: '${props.storyTitle}/${props.figmaPage.name}',
  }
  
  ${comp}
  `

  await createFile({
    filePath: storyFilePath,
    fileContent: storyFileContent,
    overwrite: true,
  })
}
