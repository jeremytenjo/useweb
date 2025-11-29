import shell from '../../../../packages/node/shell/shell'

export type PayloadTypes = {
  storybookPath: string
}

export default async function startStorybook() {
  shell(`storybook dev -c ./devtools/storybook -p 7001 --quiet --no-open`)
}
