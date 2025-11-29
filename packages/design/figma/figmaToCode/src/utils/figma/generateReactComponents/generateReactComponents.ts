import clipboardy from '../../../../../../../../devtools/utils/copyToClipboard/copyToClipboard.js'
import log from '../../../../../../../../devtools/utils/log.js'
import shell from '../../../../../../../node/shell/shell.js'
import groupArrayData from '../../../../../../../utils/array/groupArrayData/groupArrayData.js'
import sleep from '../../../../../../../utils/misc/sleep/sleep.js'
import type CreatedComponentsProps from '../../../data/CreatedComponentsProps.js'
import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'
import type { GlobalDataProps } from '../../../generateCodeFromFigma/generateCodeFromFigma.js'
import createStorybookStory from '../../../generateCodeFromFigma/handlers/createStorybookStory/createStorybookStory.js'
import createFile from '../../fileSystem/createFile.js'
import doesFolderOrFileExist from '../../fileSystem/doesFolderOrFileExist.js'
import readFile from '../../fileSystem/readFile.js'
import getIsComponentInLibFolder from '../../getIsComponentInLibFolder/getIsComponentInLibFolder.js'
import isFigmaNodeVisible from '../isFigmaNodeVisible/isFigmaNodeVisible.js'

import getChildrenComponents from './handlers/getChildrenComponents/getChildrenComponents.js'
import getComponentStyles from './handlers/getComponentStyles/getComponentStyles.js'
import getSVGContent from './handlers/getSVGContent/getSVGContent.js'
import removeUnusedContainers from './handlers/removeUnusedContainers/removeUnusedContainers.js'
import getIsComponentVariant from './utils/componentVariants/getIsComponentVariant/getIsComponentVariant.js'
import genComponentName from './utils/genComponentName/genComponentName.js'
import getUsewebComponentWrapper from './utils/getUsewebComponentWrapper/getUsewebComponentWrapper.js'
import {
  global_containersNotToCreate_add_children,
  global_containersNotToCreate_get,
} from './utils/global_containersNotToCreate/global_containersNotToCreate.js'
import { global_getIdIsInFigmaNodeIdsNotToCreate } from './utils/global_figmaNodeIdsToNotCreate/global_figmaNodeIdsToNotCreate.js'

export type GenerateReactComponentProps = {
  globalData: GlobalDataProps
  figmaNode: FigmaNodeProps
  outputDir: string | false
  figmaNodeUrl?: string
  forceGenerateComponents?: boolean
  parentsArePages?: boolean
}

export default async function generateReactComponents(
  props: GenerateReactComponentProps,
) {
  let completedPages = 0
  global.createdReactComponents = []
  const allFigmaNodes = props.figmaNode?.children || []
  const groupedArray = groupArrayData({ array: allFigmaNodes, groupLength: 10 })

  for (const figmaNodesGroup of groupedArray.groupedArray) {
    await sleep({ ms: 10000 })
    await Promise.all(
      figmaNodesGroup.map(async (figmaNodeChild: FigmaNodeProps) => {
        const isComponent = figmaNodeChild.type === 'COMPONENT'
        const storyFolder = isComponent ? 'lib/components' : 'pages'
        const { isComponentVariant } = getIsComponentVariant({
          figmaNode: figmaNodeChild,
        })
        if (isComponentVariant) return

        const componentOutputDir =
          props.globalData.cliArgs.enquireFigmaUrl || props.globalData.cliArgs.figmaUrl
            ? props.globalData.userOptions.outputComponentsDir
            : !isComponent
              ? `${props.outputDir}`
              : props.globalData.userOptions.outputComponentsDir

        const figmaNodeUrl = `https://www.figma.com/file/${
          props.globalData.userOptions.figmaFileId
        }/${props.globalData.figmaProjectData.name.replace(
          / /g,
          '-',
        )}?node-id=${figmaNodeChild.id.replace(/:/, '%3A')}`

        await generatePage({
          ...props,
          figmaNode: figmaNodeChild,
          componentOutputDir,
          storyFolder,
        })

        await createStorybookStory({
          figmaNode: figmaNodeChild,
          globalData: props.globalData,
          componentOutputDir,
          storyFolder,
          figmaNodeUrl,
        })

        completedPages = completedPages + 1
        console.log(
          `Completed ${completedPages}/${
            allFigmaNodes.filter((c) => {
              return !getIsComponentVariant({ figmaNode: c }).isComponentVariant
            }).length
          } - ${figmaNodeChild.name}`,
        )
      }),
    )
  }

  const createdReactComponents: CreatedComponentsProps = []

  await removeUnusedContainers({ createdReactComponents })
}

type GeneratePageProps = GenerateReactComponentProps & {
  componentOutputDir: string
  storyFolder: string
}

async function generatePage(props: GeneratePageProps) {
  try {
    if (!isFigmaNodeVisible({ figmaNode: props.figmaNode }).isVisible) return

    // console.log('')
    // log.progress(`Creating ${props.figmaNode.name}`, { noSpaces: true })
    await createComponentFile(props)
    // log.success(`Creating ${props.figmaNode.name}`, { noSpaces: true })

    if (props.figmaNode?.children) {
      for (const [, figmaNode] of Object.entries(props.figmaNode?.children)) {
        const componentNameUpper = genComponentName({
          name: props.figmaNode.name,
        }).componentName

        await generatePage({
          ...props,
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

  let genFile = true
  const isContainerWithChildren = Boolean(props.figmaNode?.children?.length)
  const isIcon = props.figmaNode.type === 'VECTOR'
  const isImage =
    props.figmaNode?.fills?.some((f) => {
      return f.type === 'IMAGE'
    }) && isIcon

  // do not render children of component variants
  const { idIsInFigmaNodeIdsNotToCreate } = global_getIdIsInFigmaNodeIdsNotToCreate({
    id: props.figmaNode.id,
  })

  if (idIsInFigmaNodeIdsNotToCreate && !isIcon) {
    return
  }

  // do not render containers in pages that match lib files
  const { containersNotToCreate } = global_containersNotToCreate_get()

  if (
    containersNotToCreate.some((fn) => {
      return fn === props.figmaNode.id
    }) &&
    !isIcon &&
    props.parentsArePages
  ) {
    return
  }

  // get component data
  const { isComponentVariant } = getIsComponentVariant({
    figmaNode: props.figmaNode,
  })

  if (isComponentVariant) return

  const componentNameUpper = genComponentName({
    name: props.figmaNode.name,
  }).componentName

  // dont render containers that are in lib components
  if (props.parentsArePages) {
    const isComponentInLibFolder = await getIsComponentInLibFolder({
      globalData: props.globalData,
      name: componentNameUpper,
    })
    if (isComponentInLibFolder.isComponentInLibFolder) {
      global_containersNotToCreate_add_children({
        figmaNodeChildren: props.figmaNode.children,
      })
      return
    }
  }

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
    const UsewebComponentWrapper = getUsewebComponentWrapper({
      name: componentNameUpper,
      figmaNode: props.figmaNode,
    })
    const componentDeclaration = `${UsewebComponentWrapper.wrapperComponentImport}`
    const functionsNameIsEqualToUsewebComponent =
      componentNameUpper === componentDeclaration

    const functionName = functionsNameIsEqualToUsewebComponent
      ? `My${componentDeclaration}`
      : componentNameUpper

    if (functionsNameIsEqualToUsewebComponent) {
      componentFilePath = componentFilePath.replace(componentNameUpper, functionName)
    }

    outputComponent = `import React${
      UsewebComponentWrapper.componentStates.reactImports
    } from 'react'
    import ${componentDeclaration} from '@useweb/ui/${
      UsewebComponentWrapper.wrapperComponentImport
    }'
    ${childrenComponents.npmPackageImports}
    ${UsewebComponentWrapper.componentStates.imports}
    ${childrenComponents.localParentImports}
    ${childrenComponents.localChildImports}

    export type ${componentNameUpper}Props = any
  
    export default function ${functionName}() {
      return <Wrapper>${childrenComponents.comp}</Wrapper>
    }
    
    const Wrapper = ({ children }) => {
    ${UsewebComponentWrapper.componentStates.declarations}
      return (
       ${UsewebComponentWrapper.childrenSiblings ? '<>' : ''}
        <${componentDeclaration} ${
          !UsewebComponentWrapper.resetProps
            ? `data-id='${componentNameUpper}' sx={${sx.string}}`
            : ''
        } ${UsewebComponentWrapper.componentProps}>
          {children}
        </${componentDeclaration}>
        ${UsewebComponentWrapper.childrenSiblings}
       ${UsewebComponentWrapper.childrenSiblings ? '</>' : ''}
      )
    }
  
    ${childrenComponents.localComps}
  
    `
  }

  // Icon
  if (isIcon && !isImage) {
    const iconExists = doesFolderOrFileExist(componentFilePath)
    let createIcon = !iconExists

    if (iconExists) {
      const isFileEmpty = (await readFile(componentFilePath)) === ''
      createIcon = isFileEmpty
    }

    if (createIcon) {
      const svgContent = await getSVGContent({
        globalData: props.globalData,
        figmaNode: props.figmaNode,
        figmaFileId: props.globalData.userOptions.figmaFileId,
      })
      outputComponent = svgContent.svgContent
    } else {
      genFile = false
    }
  }

  // Create file
  if ((isContainerWithChildren || isIcon || isImage) && genFile) {
    await createFile({
      filePath: componentFilePath,
      fileContent: outputComponent,
      noTimestamp: true,
      overwrite: props.globalData.userOptions.overwrite,
      prettierConfig: props.globalData.userOptions.prettierConfig,
    })

    if (
      props.globalData.allComponentsInFigmaPage.length === 0 &&
      global.createdReactComponents.length === 0
    ) {
      shell(`open ${componentFilePath}`)
      await clipboardy.write(componentNameUpper)
    }

    global.createdReactComponents.push({
      createdReactComponentPath: componentFilePath,
      createdReactComponentFolder: componentFolder,
    })
  }
}
