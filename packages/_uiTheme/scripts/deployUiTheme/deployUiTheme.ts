import shell from '../../../node/shell/shell.js'

import createComponentNamesEnum from './handlers/createComponentNamesEnum/createComponentNamesEnum.js'

type DeployUiThemeProps = {
  bumpMinorVersion?: boolean
}

export default async function deployUiTheme(props: DeployUiThemeProps) {
  await createComponentNamesEnum()

  process.exit(0)
  await shell(
    `${
      props.bumpMinorVersion ? 'npm version minor && ' : ''
    }npm run build && npm publish --access public`,
  )
}
