export type SanitizeComponentNameProps = { name: string }

// remove numbers toavoid issues
export default function sanitizeComponentName(props: SanitizeComponentNameProps) {
  const sanitezedName = props.name.replace(/^[0-9]+/g, '').replace(/-/g, '')

  return sanitezedName
}
