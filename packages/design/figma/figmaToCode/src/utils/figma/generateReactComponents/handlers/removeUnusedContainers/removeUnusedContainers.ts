import path from 'path'

import doesFolderOrFileExist from '../../../../fileSystem/doesFolderOrFileExist.js'
import getDirectories from '../../../../fileSystem/getDirectories/getDirectories.js'
import removeFolder from '../../../../fileSystem/removeFolder.js'
import readFile from '../../../../fileSystem/readFile.js'
import type CreatedComponentsProps from '../../../../../data/CreatedComponentsProps.js'

export type RemoveUnusedContainersProps = {
  createdReactComponents: CreatedComponentsProps
}

// Remove unused imported containers
export default async function removeUnusedContainers(props: RemoveUnusedContainersProps) {
  await Promise.all(
    props.createdReactComponents.map(async (createdReactComponent) => {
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
            // 3. remove components from containers folder if not imported in the output
            if (!isContainerImportedInComponent) {
              const unusedContainerPath = path.join(containersFolder, cl)
              await removeFolder({ source: unusedContainerPath })

              // 4. reomve empty container folder
              if (containersList.length === 1) {
                console.log(unusedContainerPath)
                const parentFolder = path.resolve(unusedContainerPath, '..')
                await removeFolder({ source: parentFolder })
              }
            }
          }),
        )
      }
    }),
  )
}
