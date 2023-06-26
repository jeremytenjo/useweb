//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { GoogleAdUnit, type GoogleAdUnitProps } from './component'

const defaultArgs: GoogleAdUnitProps = {
  isProd: false,
  dataAdClient: '',
  dataAdFormat: '',
  dataAdLayoutKey: '',
  dataAdSlot: '',
}

export default {
  title: 'Data display/GoogleAdUnit',
  args: defaultArgs,
  component: GoogleAdUnit,
}

const Template = (args) => {
  return (
    <>
      <GoogleAdUnit {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: GoogleAdUnitProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
