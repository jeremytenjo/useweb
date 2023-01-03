import type FigmaNodeProps from '../../../../../data/FigmaNodeProps.js'
import { type GlobalDataProps } from '../../../../../generateCodeFromFigma/generateCodeFromFigma.js'
import getImageFromImageRef from '../../../figmaApi/getImageFromImageRef/getImageFromImageRef.js'

export type GetUsewebComponentProps = {
  figmaNode: FigmaNodeProps
  name: string
  npmPackageImports: string
  comp: string
  globalData: GlobalDataProps
}

export default async function getUsewebComponent(props: GetUsewebComponentProps) {
  const isIcon = props.figmaNode.type === 'VECTOR'

  let comp = ''
  let npmPackageImports = ''

  // TODO add Date Picker
  const isButton = props.figmaNode.name.toLowerCase().includes('button') && !isIcon
  const isTextfield = props.figmaNode.name.toLowerCase().includes('textfield')
  const isTextarea = props.figmaNode.name.toLowerCase().includes('textarea')
  const isDropdown = props.figmaNode.name.toLowerCase().includes('dropdown')
  const isDatePicker = props.figmaNode.name.toLowerCase().includes('date picker')
  const isDivider = props.figmaNode.name.toLowerCase().includes('divider')
  const isAvatar = props.figmaNode.name.toLowerCase().includes('avatar')
  const isStarRating = props.figmaNode.name.toLowerCase().includes('star rating')

  // DatePicker
  if (isDatePicker) {
    // console.log(props.figmaNode)
    const importStatement = `import UsewebDatePicker from '@useweb/ui/DatePicker'`
    if (!props.npmPackageImports.includes(`${importStatement}`)) {
      npmPackageImports += `${importStatement}\n`
    }

    // comp += `<UsewebDatePicker  />\n`
  }

  // Rating
  if (isStarRating) {
    const importStatement = `import UsewebRating from '@useweb/ui/Rating'`
    if (!props.npmPackageImports.includes(`${importStatement}`)) {
      npmPackageImports += `${importStatement}\n`
    }

    comp += `<UsewebRating name='${props.figmaNode.name}' value={5} />\n`
  }

  // Avatar
  if (isAvatar) {
    const primaryFill = props?.figmaNode?.fills[0]
    if (primaryFill) {
      const avatarImageSrc = await getImageFromImageRef({
        figmaFileId: props.globalData.userOptions.figmaFileId,
        personalAccessToken: props.globalData.userOptions.personalAccessToken,
        imageRef: primaryFill.imageRef,
      })
      const importStatement = `import UsewebAvatar from '@useweb/ui/Avatar'`
      if (!props.npmPackageImports.includes(`${importStatement}`)) {
        npmPackageImports += `${importStatement}\n`
      }
      comp += `<UsewebAvatar src={'${avatarImageSrc.imageUrl}'} alt='avatar' />\n`
    }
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
