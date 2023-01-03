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

  // TODO add Date Picker, Avatar, Rating
  const isButton = props.figmaNode.name.toLowerCase().includes('button') && !isIcon
  const isTextfield = props.figmaNode.name.toLowerCase().includes('textfield')
  const isTextarea = props.figmaNode.name.toLowerCase().includes('textarea')
  const isDropdown = props.figmaNode.name.toLowerCase().includes('dropdown')
  const isDatePicker = props.figmaNode.name.toLowerCase().includes('date picker')
  const isDivider = props.figmaNode.name.toLowerCase().includes('divider')

  // DatePicker
  if (isDatePicker) {
    // console.log(props.figmaNode)
    const importStatement = `import UsewebDatePicker from '@useweb/ui/DatePicker'`
    if (!props.npmPackageImports.includes(`${importStatement}`)) {
      npmPackageImports += `${importStatement}\n`
    }

    // comp += `<UsewebDatePicker  />\n`
  }

  // Divider
  if (isDivider) {
    const importStatement = `import UsewebDivider from '@useweb/ui/Divider'`
    if (!props.npmPackageImports.includes(`${importStatement}`)) {
      npmPackageImports += `${importStatement}\n`
    }

    comp += `<UsewebDivider />\n`
  }

  // Dropdown
  if (isDropdown) {
    const importStatement = `import UsewebSelect from '@useweb/ui/Select'`
    if (!props.npmPackageImports.includes(`${importStatement}`)) {
      npmPackageImports += `${importStatement}\n`
    }

    const label = props.figmaNode.name.replace(/(D|d)ropdown/, '')
    comp += `<UsewebSelect name='${label}' label='${label}' options={[{ value: 'option', label: 'Option 1' }]} />\n`
  }

  // Button
  if (isButton) {
    const importStatement = `import UsewebButton from '@useweb/ui/Button'`
    if (!props.npmPackageImports.includes(`${importStatement}`)) {
      npmPackageImports += `${importStatement}\n`
    }

    const buttonChildren =
      props.figmaNode?.children?.filter((c) => c.type === 'TEXT')?.[0]?.characters ||
      props.name
    comp += `<UsewebButton name='${props.name}'>${buttonChildren}</UsewebButton>\n`
  }

  // Textfield - Textarea
  else if (isTextfield || isTextarea) {
    const importStatement = `import UsewebTextfield from '@useweb/ui/Textfield'`

    if (!props.npmPackageImports.includes(`${importStatement}`)) {
      npmPackageImports += `${importStatement}\n`
    }
    const textfieldValue = `${props.name.replace('Textfield', '')}`
    comp += `<UsewebTextfield name='${textfieldValue}' placeholder='${textfieldValue}' ${
      isTextarea ? 'multine' : ''
    } />\n`
  }

  // End
  const isUsewebComponent = comp || npmPackageImports
  return { comp, npmPackageImports, isUsewebComponent: Boolean(isUsewebComponent) }
}

export type GetUsewebComponentReturn = ReturnType<typeof getUsewebComponent>
