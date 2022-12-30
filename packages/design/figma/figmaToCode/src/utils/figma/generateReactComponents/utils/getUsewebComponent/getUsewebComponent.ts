import type FigmaNodeProps from '../../../../../data/FigmaNodeProps.js'

export type GetUsewebComponentProps = {
  figmaNode: FigmaNodeProps
  name: string
  npmPackageImports: string
  comp: string
}

export default function getUsewebComponent(props: GetUsewebComponentProps) {
  const isIcon = props.figmaNode.type === 'VECTOR'

  let comp = ''
  let npmPackageImports = ''

  const isButton = props.figmaNode.name.toLowerCase().includes('button') && !isIcon
  const isTextfield = props.figmaNode.name.toLowerCase().includes('textfield')

  // Button
  if (isButton) {
    const buttonChildren =
      props.figmaNode?.children?.filter((c) => c.type === 'TEXT')?.[0]?.characters ||
      props.name
    if (
      !props.npmPackageImports.includes(`import UsewebButton from '@useweb/ui/Button'`)
    ) {
      npmPackageImports += `import UsewebButton from '@useweb/ui/Button'\n`
    }
    comp += `<UsewebButton name='${props.name}'>${buttonChildren}</UsewebButton>\n`
  }

  // Textfield
  else if (isTextfield) {
    if (
      !props.npmPackageImports.includes(
        `import UsewebTextfield from '@useweb/ui/Textfield'`,
      )
    ) {
      npmPackageImports += `import UsewebTextfield from '@useweb/ui/Textfield'\n`
    }
    const textfieldValue = `${props.name.replace('Textfield', '')}`
    comp += `<UsewebTextfield name='${textfieldValue}' placeholder='${textfieldValue}' />\n`
  }

  // End
  const isUsewebComponent = comp || npmPackageImports
  return { comp, npmPackageImports, isUsewebComponent: Boolean(isUsewebComponent) }
}

export type GetUsewebComponentReturn = ReturnType<typeof getUsewebComponent>
