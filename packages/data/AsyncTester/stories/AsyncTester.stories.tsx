//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { AsyncTester, type AsyncTesterProps } from './component'

const defaultArgs: AsyncTesterProps = {
  fn: () => {
    return { hello: 'you' }
  },
  autoExec: true,
}

export default {
  title: 'Data/AsyncTester',
  args: defaultArgs,
  component: AsyncTester,
}

const Template = (args) => {
  return (
    <>
      <AsyncTester {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: AsyncTesterProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
