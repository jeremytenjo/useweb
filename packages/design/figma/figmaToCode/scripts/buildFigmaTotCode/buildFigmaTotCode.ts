import shell from '../../../../../node/shell/shell.js'

import addFigmaToCodeConfigPropsTypes from './handlers/addFigmaToCodeConfigPropsTypes/addFigmaToCodeConfigPropsTypes.js'

export default async function buildFigmaTotCode() {
  await shell(
    'node ./node_modules/@useweb/compiler/build --node --indexDtsDirPathFallback types --importRequire',
  )
  await addFigmaToCodeConfigPropsTypes()
}
