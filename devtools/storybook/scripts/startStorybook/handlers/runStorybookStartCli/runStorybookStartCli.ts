import shell from '../../../../../../packages/node/shell/shell.js'

type Props = {
  noManagerCache?: boolean
}

export default async function runStorybookStartCli({ noManagerCache }: Props) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const noManagerCacheArg = noManagerCache ? '--no-manager-cache' : ''

  shell(`storybook dev -c ./devtools/storybook -p 7001 --quiet --no-open`)
}
