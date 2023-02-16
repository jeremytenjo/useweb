import shell from '../../../node/shell/shell.js'

import createComponentNamesEnum from './handlers/createComponentNamesEnum/createComponentNamesEnum.js'

type DeployUiThemeProps = {
  bumpMinorVersion?: boolean
}

export default async function deployUiTheme(props: DeployUiThemeProps) {
  await createComponentNamesEnum()

  await shell(
    `${
      props.bumpMinorVersion ? 'cd ../_uiTheme && npm version minor && ' : ''
    }npm run build && npm publish --access public`,
  )
  let pkj = { default: { version: '' } }
  if (props.bumpMinorVersion) {
    pkj = await import('../../package.json', {
      assert: { type: 'json' },
    })
  }

  return { newPackageVersion: pkj?.default?.version }
}
