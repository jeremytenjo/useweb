import path from 'path'

import * as changeCase from 'change-case'

import createFile from '../../fileSystem/createFile.js'
import { type GlobalDataProps } from '../../../index.js'
import log from '../../../../../../../../devtools/utils/log.js'
import createStorybookStory from '../../../handlers/createStorybookStory/createStorybookStory.js'
import isFigmaNodeVisible from '../isFigmaNodeVisible/isFigmaNodeVisible.js'
import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'
import doesFolderOrFileExist from '../../fileSystem/doesFolderOrFileExist.js'
import getDirectories from '../../fileSystem/getDirectories/getDirectories.js'
import removeFolder from '../../fileSystem/removeFolder.js'
import readFile from '../../fileSystem/readFile.js'

import getComponentStyles from './handlers/getComponentStyles/getComponentStyles.js'
import getSVGContent from './handlers/getSVGContent/getSVGContent.js'
import getChildrenComponents from './handlers/getChildrenComponents/getChildrenComponents.js'

export type GenerateReactComponentProps = {
  globalData: GlobalDataProps
  figmaNode: FigmaNodeProps
  outputDir: string | false
  storyFolder: string
  figmaNodeUrl?: string
  forceGenerateComponents?: boolean
}

export default async function generateReactComponents(
  props: GenerateReactComponentProps,
) {
  let completedPages = 0
  global.createdReactComponents = []

  await Promise.all(
    props.figmaNode?.children?.map(async (figmaNodeChild) => {
      const componentOutputDir = `${props.outputDir}`

      await generatePage({
        ...props,
        figmaNode: figmaNodeChild,
        componentOutputDir,
      })

      await createStorybookStory({
        figmaNode: figmaNodeChild,
        globalData: props.globalData,
        componentOutputDir,
        storyFolder: props.storyFolder,
      })

      completedPages = completedPages + 1
      console.log(
        `Completed ${completedPages}/${props.figmaNode.children.length} - ${figmaNodeChild.name}`,
      )
    }),
  )

  const createdReactComponents: {
    createdReactComponentPath: string
    createdReactComponentFolder: string
  }[] = global.createdReactComponents || []

  await Promise.all(
    createdReactComponents.map(async (createdReactComponent) => {
      const componentContent = await readFile(
        createdReactComponent.createdReactComponentPath,
      )
      // remove unused containers in components
      // 1. get component containers
      const containersFolder = path.join(
        process.cwd(),
        createdReactComponent.createdReactComponentFolder,
        'containers',
      )
      const containersFolderExists = doesFolderOrFileExist(containersFolder)

      if (containersFolderExists) {
        const containersList = (await getDirectories({ source: containersFolder })) || []
        // 2. check if containers are imported in the output
        await Promise.all(
          containersList.map(async (cl) => {
            const isContainerImportedInComponent = componentContent.includes(
              `containers/${cl}`,
            )
            // 3 remove components from containers folder if not imported in the output
            if (!isContainerImportedInComponent) {
              const unusedContainerPath = path.join(containersFolder, cl)
              await removeFolder({ source: unusedContainerPath })
            }
          }),
        )
      }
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
          outputDir: false,
          storyFolder: props.storyFolder,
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
  const componentFolder = `${props.componentOutputDir}/${componentNameUpper}`
  let outputComponent = ''
  let componentFilePath = `${componentFolder}/${componentNameUpper}.tsx`

  if (isIcon) {
    componentFilePath = `${props.globalData.userOptions.outputIconsDir}/${componentNameUpper}/${componentNameUpper}.tsx`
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

  // Icon
  if (isIcon && !isImage) {
    const svgContent = await getSVGContent({
      globalData: props.globalData,
      figmaNode: props.figmaNode,
      figmaFileId: props.globalData.userOptions.figmaFileId,
    })

    outputComponent = svgContent.svgContent
  }

  // Create file
  if (isContainerWithChildren || isIcon || isImage) {
    await createFile({
      filePath: componentFilePath,
      fileContent: outputComponent,
      noTimestamp: true,
      overwrite: props.globalData.userOptions.overwrite,
      prettierConfig: props.globalData.userOptions.prettierConfig,
    })

    global.createdReactComponents.push({
      createdReactComponentPath: componentFilePath,
      createdReactComponentFolder: componentFolder,
    })
  }
}
