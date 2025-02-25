import type { SuperCodeGeneratorFilesSchema } from '@jeremytenjo/super-code-generator'

export default function getReadme(): SuperCodeGeneratorFilesSchema[0] {
  return {
    path: () => {
      return 'README.md'
    },
    template: ({ name, helpers: { changeCase } }) => {
      const nameLC = changeCase.lowerCase(name)

      return `
        # ${name}
        ## Installation

        ${'```'}sh
          npm i @useweb/${nameLC}
        ${'```'}
        `
    },
  }
}
