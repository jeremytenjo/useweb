import capitalize from '../../../../../../utils/string/capitalize/src/index.js'

export type SanitizeComponentNameProps = { name: string }

// remove numbers toavoid issues
export default function sanitizeComponentName(props: SanitizeComponentNameProps) {
  const sanitezedName = capitalize(props.name.replace(/^[0-9]+/g, '').replace(/-/g, ''))

  return sanitezedName
}
