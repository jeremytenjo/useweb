//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import UseDataUi, { type UseDataUiProps } from '../src/index'

const defaultArgs: UseDataUiProps<any> = {}

export default {
  title: 'Data/UseDataUi',
  args: defaultArgs,
  component: UseDataUi,
}

const Template = (args: UseDataUiProps<any>) => {
  return (
    <>
      <UseDataUi {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: UseDataUiProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
