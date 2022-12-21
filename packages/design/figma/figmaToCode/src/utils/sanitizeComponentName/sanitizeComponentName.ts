import * as changeCase from 'change-case'

export type SanitizeComponentNameProps = { name: string }

// remove numbers to avoid issues
export default function sanitizeComponentName(props: SanitizeComponentNameProps) {
  const sanitezedName = changeCase.pascalCase(
    props.name.replace(/^[0-9]+/g, '').replace(/-/g, ' '),
  )

  return sanitezedName
}
