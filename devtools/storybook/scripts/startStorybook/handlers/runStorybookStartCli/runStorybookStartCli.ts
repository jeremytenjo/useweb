import shell from '../../../../../../packages/node/shell/shell.js'

type Props = {
  noManagerCache?: boolean
}

export default async function runStorybookStartCli({ noManagerCache }: Props) {
  const noManagerCacheArg = noManagerCache ? '--no-manager-cache' : ''

  shell(`storybook dev -c ./devtools/storybook -p 7000 --quiet --no-open`)
}
