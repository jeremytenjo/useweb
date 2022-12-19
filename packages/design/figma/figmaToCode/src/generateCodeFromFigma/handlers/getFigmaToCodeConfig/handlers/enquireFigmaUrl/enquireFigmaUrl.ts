// https://github.com/enquirer/enquirer
import enquirer from 'enquirer'

export type EnquireFigmaUrlPropsReturn = {
  figmaUrl: string
}

export default async function enquireFigmaUrl(): Promise<EnquireFigmaUrlPropsReturn> {
  console.log('')
  const { figmaUrl }: EnquireFigmaUrlPropsReturn = await enquirer.prompt([
    {
      type: 'input',
      name: 'figmaUrl',
      message: 'Figma URL',
      required: true,
    },
  ])

  console.log('')

  return { figmaUrl }
}
