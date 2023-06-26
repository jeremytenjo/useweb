//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { type UiThemeProps } from './component'

const defaultArgs: UiThemeProps = {
  children: undefined,
  theme: {},
}

export default {
  title: 'theme/uiTheme',
  args: defaultArgs,
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args) => {
  return <>uiTheme</>
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: UiThemeProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
