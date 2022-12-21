import * as changeCase from 'change-case'

export type GenComponentNameProps = { name: string }

export default function genComponentName(props: GenComponentNameProps) {
  const componentName = changeCase.pascalCase(props.name).replace(/\s/g, '')

  return { componentName }
}
