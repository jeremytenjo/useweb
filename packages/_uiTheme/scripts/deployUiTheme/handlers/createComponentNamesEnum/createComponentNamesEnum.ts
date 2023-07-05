import glob from '../../../../../../devtools/utils/glob.js'
import createFile from '../../../../../design/figma/figmaToCode/src/utils/fileSystem/createFile.js'
import log from '../../../../../../devtools/utils/log.js'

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
  const names = compsPaths.map((p) => {
    const split = p.split('/')
    const componentName = split[split.length - 3]
    componentsList += `  '${componentName}', \n`

    return componentName
  })

  console.log(names.sort())

  const fileContent = `// List of component that export @mui/material/* internally
const muiComponents = [
  'CssBaseline',
${componentsList}] as const

export { muiComponents }

// https://steveholgado.com/typescript-types-from-arrays/
export type ComponentNamesEnum = typeof muiComponents[number]`
  const filePath = `${rootPath}packages/_uiTheme/src/componentNamesEnum.ts`

  await createFile({ filePath, fileContent, nojs: true, overwrite: true })
  log.success(`Created Compoent names`)
  console.log(`${names}`)
}

export type CreateComponentNamesEnumReturn = ReturnType<typeof createComponentNamesEnum>
