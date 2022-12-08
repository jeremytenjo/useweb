import * as changeCase from 'change-case'

import figmaApiFetchApi from '../../../utils/figma/figmaApi/figmaApiFetchApi/figmaApiFetchApi.js'
import createFile from '../../../utils/fileSystem/createFile.js'
import { type GlobalDataProps } from '../../generateCodeFromFigma.js'
import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'

export type CreateStorybookStoryProps = {
  globalData: GlobalDataProps
  figmaNode: FigmaNodeProps
  componentOutputDir: string
  storyFolder: string
}

export default async function createStorybookStory(props: CreateStorybookStoryProps) {
  const childNameUpper = changeCase.capitalCase(props.figmaNode.name).replace(/\s/g, '')

  const { figmaData: images } = await figmaApiFetchApi({
    url: `images/${props.globalData.userOptions.figmaFileId}?ids=${props.figmaNode.id}&format=svg`,
    personalAccessToken: props.globalData.userOptions.personalAccessToken,
  })
  const titlePrefix = props.globalData.userOptions.storyTitlePrefix
    ? `${props.globalData.userOptions.storyTitlePrefix}/`
    : ''
  const [imageUrl] = Object.values(images.images)
  const storyFilePath = `${props.componentOutputDir}/${childNameUpper}/stories/${childNameUpper}.stories.tsx`
  const storyFileContent = `//https://storybook.js.org/docs/react/writing-docs/docs-page
    import React from 'react'
    import PixelPerfect from '@useweb/pixel-perfect'
    
    import ${childNameUpper}Component from '../${childNameUpper}'
    
    export default {
      title: '${titlePrefix}${props.storyFolder}',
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
    noTimestamp: true,
  })
}
