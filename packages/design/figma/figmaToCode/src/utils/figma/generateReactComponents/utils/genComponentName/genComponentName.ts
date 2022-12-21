import * as changeCase from 'change-case'

export type GenComponentNameProps = { name: string }

export default function genComponentName(props: GenComponentNameProps) {
  const sanitezedName = props.name
    .replace(/^[0-9]+/g, '')
    .replace(/-/g, ' ')
    .replace(/\s/g, ' ')

  const componentName = changeCase.pascalCase(sanitezedName)

  return { componentName }
}
