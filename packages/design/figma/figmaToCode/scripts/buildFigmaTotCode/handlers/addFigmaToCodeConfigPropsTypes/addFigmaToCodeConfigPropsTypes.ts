import shell from '../../../../../../../node/shell/shell.js'

export default async function addFigmaToCodeConfigPropsTypes() {
  shell(
    'npx -p typescript tsc src/generateCodeFromFigma/handlers/getFigmaToCodeConfig/getFigmaToCodeConfig.ts --declaration --allowJs --emitDeclarationOnly --esModuleInterop --outDir build/types',
  )
}
