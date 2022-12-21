export type SanitizeComponentNameProps = { name: string }

// remove numbers to avoid issues
export default function sanitizeComponentName(props: SanitizeComponentNameProps) {
  const sanitezedName = capitalize(props.name.replace(/^[0-9]+/g, '').replace(/-/g, ' '))

  return sanitezedName
}

function capitalize(string) {
  if (typeof string !== 'string') return ''
  return string.charAt(0).toUpperCase() + string.slice(1)
}
