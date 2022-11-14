import * as changeCase from 'change-case'
import fetch from 'node-fetch'
// https://github.com/jonbern/fetch-retry
import withRetry from 'fetch-retry'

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
        const fetchRetry = withRetry(fetch as any)
        const images: any = await fetchRetry(
          `https://api.figma.com/v1/images/${props.globalData.userOptions.figmaFileId}?ids=${child.id}&format=svg`,
          {
            headers: {
              'X-FIGMA-TOKEN': props.globalData.userOptions.personalAccessToken,
            },
            // wait 1 minute to try again in case rate limit hit
            retryDelay: 60000,
            retryOn: async function (attempt, error: any, response) {
              if (response) {
                const json = await response.clone().json()
                // Rate limit exceeded
                if (json.status === 429) {
                  return true
                }
              }

              if (error) {
                return false
              }

              if (attempt < 5) {
                return true
              }

              return false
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
