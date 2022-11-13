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

  if (props.globalData.rootFigmaNode?.children) {
    await Promise.all(
      props.globalData.rootFigmaNode?.children.map(async (child) => {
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

        const storyFilePath = `${props.globalData.userOptions.outputDir}/stories/${childNameUpper}.stories.tsx`
        const storyFileContent = `//https://storybook.js.org/docs/react/writing-docs/docs-page
    import React from 'react'
    import PixelPerfect from '@useweb/pixel-perfect'
    
    import ${childNameUpper}Component from '../${figmaNodeName}/${childNameUpper}/${childNameUpper}'
    
    export default {
      title: '${props.globalData.userOptions.storyTitle}/${props.globalData.rootFigmaNode.name}',
    }
    
    export const ${childNameUpper} = {
      render: () => {
        return (
          <>
            <PixelPerfect
              hide={true}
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
    }
    `

        await createFile({
          filePath: storyFilePath,
          fileContent: storyFileContent,
          overwrite: true,
        })
      }),
    )
  }
}
