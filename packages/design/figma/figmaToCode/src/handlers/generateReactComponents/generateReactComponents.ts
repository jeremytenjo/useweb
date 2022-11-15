import * as changeCase from 'change-case'

import createFile from '../../utils/createFile.js'
import { type GlobalDataProps } from '../../index.js'
import log from '../../../../../../../devtools/utils/log.js'
import createStorybookStory from '../createStorybookStory/createStorybookStory.js'
import isFigmaNodeVisible from '../../utils/figma/isFigmaNodeVisible/isFigmaNodeVisible.js'
import type FigmaNodeProps from '../../data/FigmaNodeProps.js'

import getComponentStyles from './handlers/getComponentStyles/getComponentStyles.js'
import getSVGContent from './handlers/getSVGContent/getSVGContent.js'
import getChildrenComponents from './handlers/getChildrenComponents/getChildrenComponents.js'

export type GenerateReactComponentProps = {
  globalData: GlobalDataProps
  figmaNode: FigmaNodeProps
  figmaNodeUrl?: string
}

export default async function generateReactComponents(
  props: GenerateReactComponentProps,
) {
  let completedPages = 0

  await Promise.all(
    props.figmaNode?.children?.map(async (figmaNodeChild) => {
      const componentOutputDir = `${
        props.globalData.userOptions.outputDir
      }/${props.globalData.userOptions.pageName.replace(/ /g, '')}`

      await generatePage({
        ...props,
        figmaNode: figmaNodeChild,
        componentOutputDir,
      })
      await createStorybookStory({
        figmaNode: figmaNodeChild,
        globalData: props.globalData,
        componentOutputDir,
      })
      completedPages = completedPages + 1
      console.log(
        `Completed ${completedPages}/${props.figmaNode.children.length} - ${figmaNodeChild.name}`,
      )
    }),
  )
}

type GeneratePageProps = GenerateReactComponentProps & {
  componentOutputDir: string
}

async function generatePage(props: GeneratePageProps) {
  try {
    if (!isFigmaNodeVisible({ figmaNode: props.figmaNode }).isVisible) return

    await createComponentFile(props)

    if (props.figmaNode?.children) {
      for (const [, figmaNode] of Object.entries(props.figmaNode?.children)) {
        const componentNameUpper = changeCase
          .capitalCase(props.figmaNode.name)
          .replace(/\s/g, '')

        await generatePage({
          figmaNode,
          componentOutputDir: `${props.componentOutputDir}/${componentNameUpper}/containers`,
          globalData: props.globalData,
          figmaNodeUrl: `${props.figmaNode.name} - ${props.globalData.figmaFileUrl}?node-id=${props.figmaNode.id}`,
        })
      }
    }
  } catch (error) {
    log.error(
      `Error converting  - ${props.figmaNodeUrl} - ${String(error)} ${
        props.figmaNodeUrl
      }`,
    )
  }
}

const createComponentFile = async (props: GeneratePageProps) => {
  if (!isFigmaNodeVisible({ figmaNode: props.figmaNode }).isVisible) return

  const componentNameUpper = changeCase
    .capitalCase(props.figmaNode.name)
    .replace(/\s/g, '')
  const componentNameNoCase = changeCase.noCase(componentNameUpper)
  const isContainerWithChildren = Boolean(props.figmaNode?.children?.length)
  const isIcon = props.figmaNode.type === 'VECTOR'
  const isImage = props.figmaNode?.fills?.some((f) => f.type === 'IMAGE') && isIcon
  let outputComponent = ''
  let componentFilePath = `${props.componentOutputDir}/${componentNameUpper}/${componentNameUpper}.tsx`
  let iconError = false
  let iconSVG = ''

  if (isIcon) {
    componentFilePath = `${props.globalData.userOptions.iconsDir}/${componentNameUpper}/${componentNameUpper}.tsx`
  }

  // Icon
  if (isIcon && !isImage) {
    const svgContent = await getSVGContent({
      globalData: props.globalData,
      figmaNode: props.figmaNode,
      figmaFileId: props.globalData.userOptions.figmaFileId,
    })

    iconSVG = svgContent.svgContent

    if (svgContent.error) {
      iconError = true
    }

    outputComponent = svgContent.svgContent
  }

  const sx = await getComponentStyles({
    figmaNode: props.figmaNode,
    type: props.figmaNode.type,
    parentComponent: props.figmaNode,
    figmaNodeUrl: props.figmaNodeUrl,
    globalData: props.globalData,
  })

  const childrenComponents = await getChildrenComponents({
    wrapperName: componentNameUpper,
    figmaNode: props.figmaNode,
    globalData: props.globalData,
    figmaNodeUrl: props.figmaNodeUrl,
    componentFilePath,
    iconError,
    iconSVG,
  })

  // Container
  if (isContainerWithChildren || isImage) {
    const isButton = componentNameUpper.includes('Button')
    const wrapperComponentImport = isButton ? 'Button' : 'Box'
    const wrapperComponent = isButton ? 'MuiButton' : 'Box'
    const componentProps = isButton ? `name='${componentNameNoCase}'` : ''

    outputComponent = `import React from 'react'
  import ${wrapperComponent} from '@useweb/ui/${wrapperComponentImport}'
  ${childrenComponents.npmPackageImports}

  ${childrenComponents.localImports}

  export default function ${componentNameUpper}() {
    return <Wrapper>${childrenComponents.comp}</Wrapper>
  }
  
  const Wrapper = ({ children }) => {
    return (
      <${wrapperComponent} data-id='${componentNameUpper}' sx={${sx.string}} ${componentProps}>
        {children}
      </${wrapperComponent}>
    )
  }

  ${childrenComponents.localComps}

  `
  }

  if ((isContainerWithChildren || isIcon || isImage) && !iconError) {
    await createFile({
      filePath: componentFilePath,
      fileContent: outputComponent,
      noTimestamp: true,
      overwrite: props.globalData.userOptions.overwrite,
      prettierConfig: props.globalData.userOptions.prettierConfig,
    })
  }
}
