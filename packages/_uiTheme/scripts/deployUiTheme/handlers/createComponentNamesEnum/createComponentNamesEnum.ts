import glob from '../../../../../../devtools/utils/glob.js'
import createFile from '../../../../../design/figma/figmaToCode/src/utils/fileSystem/createFile.js'

export default async function createComponentNamesEnum() {
  const rootPath = `/Users/jeremytenjo/Dev/useweb/`
  const pattern = `${rootPath}packages/_ui/src/**/index.tsx`
  const compsPaths: string[] = (await glob({
    pattern,
    options: {
      ignore: '**/node_modules/**',
    },
  })) as any
  let componentsList = ''
  compsPaths.map((p) => {
    const split = p.split('/')
    const componentName = split[split.length - 3]
    componentsList += `  '${componentName}', \n`
  })

  const fileContent = `// List of component that export @mui/material/* internally
const muiComponents = [
${componentsList}] as const

// https://steveholgado.com/typescript-types-from-arrays/
export type ComponentNamesEnum = typeof muiComponents[number]`
  const filePath = `${rootPath}packages/_uiTheme/src/componentNamesEnum.ts`

  await createFile({ filePath, fileContent, nojs: true, overwrite: true })
}

export type CreateComponentNamesEnumReturn = ReturnType<typeof createComponentNamesEnum>
