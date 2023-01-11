import figmaApiFetchApi from '../../../utils/figma/figmaApi/figmaApiFetchApi/figmaApiFetchApi.js'
import createFile from '../../../utils/fileSystem/createFile.js'
import { type GlobalDataProps } from '../../generateCodeFromFigma.js'
import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'
import genComponentName from '../../../utils/figma/generateReactComponents/utils/genComponentName/genComponentName.js'
import getIsComponentVariant from '../../../utils/figma/generateReactComponents/utils/componentVariants/getIsComponentVariant/getIsComponentVariant.js'
import { global_containersNotToCreate_get } from '../../../utils/figma/generateReactComponents/utils/global_containersNotToCreate/global_containersNotToCreate.js'

export type CreateStorybookStoryProps = {
  globalData: GlobalDataProps
  figmaNode: FigmaNodeProps
  componentOutputDir: string
  storyFolder: string
  figmaNodeUrl: string
}

export default async function createStorybookStory(props: CreateStorybookStoryProps) {
  // do not render containers in pages that match lib files
  const { containersNotToCreate } = global_containersNotToCreate_get()

  if (containersNotToCreate.some((fn) => fn === props.figmaNode.id)) {
    console.log(props.figmaNode.name)
    return
  }

  const { isComponentVariant } = getIsComponentVariant({ figmaNode: props.figmaNode })
  if (isComponentVariant) return
  const childNameUpper = genComponentName({ name: props.figmaNode.name }).componentName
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
      title: '${titlePrefix}${props.storyFolder}/${childNameUpper}',
    }
    
    export const Default = {
      render: () => {
        return (
          <>
            <PixelPerfect
              hide={true}
              assets={[
                {
                  width: 0,
                  // Design ${props.figmaNodeUrl}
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
