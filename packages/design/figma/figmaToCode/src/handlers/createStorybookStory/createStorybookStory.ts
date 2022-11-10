import * as changeCase from 'change-case'
import fetch from 'node-fetch'

import createFile from '../../utils/createFile.js'
import { type GlobalDataProps } from '../../index.js'

export type CreateStorybookStoryProps = {
  globalData: GlobalDataProps
}

export default async function createStorybookStory(props: CreateStorybookStoryProps) {
  const figmaNodeName = changeCase
    .capitalCase(props.globalData.rootFigmaNode.name)
    .replace(/\s/g, '')

  let imports = ''
  let comp = ''

  if (props.globalData.rootFigmaNode?.children) {
    for (const child of props.globalData.rootFigmaNode?.children) {
      const childNameUpper = changeCase.capitalCase(child.name).replace(/\s/g, '')
      const images: any = await fetch(
        `https://api.figma.com/v1/images/${props.globalData.userOptions.figmaFileId}?ids=${child.id}&format=svg`,
        {
          headers: {
            'X-FIGMA-TOKEN': props.globalData.userOptions.personalAccessToken,
          },
        },
      ).then((d) => d.json())

      if (images.err) {
        throw new Error(images.err)
      }

      const [imageUrl] = Object.values(images.images)

      imports += `import ${childNameUpper}Component from '../${figmaNodeName}/${childNameUpper}/${childNameUpper}'\n`
      comp += `export const ${childNameUpper} = {
        render: () => {
          return (
            <>
              <PixelPerfect
                assets={[
                  {
                    width: 0,
                    url: '${imageUrl}',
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

  const storyFilePath = `${props.globalData.userOptions.outputDir}/stories/figmaToCode.stories.tsx`
  const storyFileContent = `//https://storybook.js.org/docs/react/writing-docs/docs-page
  import React from 'react'
  import PixelPerfect from '@useweb/pixel-perfect'
  
  ${imports}
  
  export default {
    title: '${props.globalData.userOptions.storyTitle}/${props.globalData.rootFigmaNode.name}',
  }
  
  ${comp}
  `

  await createFile({
    filePath: storyFilePath,
    fileContent: storyFileContent,
    overwrite: true,
  })
}
