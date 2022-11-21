// https://github.com/enquirer/enquirer
import enquirer from 'enquirer'

export type EnquireOptionsProps = {
  defaultFigmaFileId: string
  defaultFigmaPageName: string
}

export type EnquireOptionsReturn = {
  figmaFileId: string
  figmaPageName: string
  figmaNodeId: string
}

export default async function enquireOptions(
  props: EnquireOptionsProps,
): Promise<EnquireOptionsReturn> {
  console.log('')
  const { figmaFileId, figmaPageName, figmaNodeId }: EnquireOptionsReturn =
    await enquirer.prompt([
      {
        type: 'input',
        name: 'figmaNodeId',
        message: 'Figma node id to convert',
      },
      {
        type: 'input',
        name: 'figmaFileId',
        message: 'Figma File ID',
        initial: props.defaultFigmaFileId,
      },
      {
        type: 'input',
        name: 'figmaPageName',
        message: 'Page Name',
        initial: props.defaultFigmaPageName,
      },
    ])

  console.log('')

  return { figmaFileId, figmaPageName, figmaNodeId }
}
