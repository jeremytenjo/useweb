import type {
  SuperCodeGeneratorTemplateSchema,
  SuperCodeGeneratorFilesSchema,
} from '@jeremytenjo/super-code-generator'

// https://github.com/jeremytenjo/super-code-generator/tree/master#component-type-properties
const files: SuperCodeGeneratorFilesSchema = [
  {
    path: () => {
      return `src/index.ts`
    },
    template: ({ name, helpers }) => {
      const camelCase = helpers.changeCase.camelCase(name)
      const pascalCase = helpers.changeCase.pascalCase(name)

      return `import useAsync, { type UseAsyncProps } from '@useweb/use-async'
      import assert from '@useweb/assert'

export type ${pascalCase}Props = { name: string }

export default function ${camelCase}(props: ${pascalCase}Props) {
  assert({ props })

  const data = 'hi'

  return { data }
}

// Hook
export type ${pascalCase}Return = ReturnType<typeof ${camelCase}>

type Use${pascalCase}Props = Omit<UseAsyncProps, 'fn'>

export function use${pascalCase}(props: Use${pascalCase}Props) {
  const data = useAsync<${pascalCase}Props, ${pascalCase}Return>({
    ...(props || {}),
    fn: ${camelCase},
  })

  return data
}
`
    },
  },
]

const template: SuperCodeGeneratorTemplateSchema = {
  type: 'Function with Hook',
  files,
}

export default template
