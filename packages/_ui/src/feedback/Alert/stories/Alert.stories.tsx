//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { Alert, type AlertProps } from './component'

const defaultArgs: AlertProps = {
  children: <>Alert</>,
}

export default {
  title: 'Input/Alert',
  args: defaultArgs,
}

const Template = (args) => {
  return (
    <>
      <Alert {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: AlertProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
