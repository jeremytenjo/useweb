//https://storybook.js.org/docs/react/writing-docs/docs-page

import Component from '../src'

const defaultArgs = {}

export default {
  title: 'Testing/Sleep',
  args: defaultArgs,
}

const Template = () => {
  return (
    <button
      onClick={async () => {
        await Component({ ms: 500 })
      }}
    >
      Run sleep(500)
    </button>
  )
}

export const Default = {
  render: () => {
    return <Template />
  },
}
