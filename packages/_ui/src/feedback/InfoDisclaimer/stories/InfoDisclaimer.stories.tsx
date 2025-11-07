//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import InfoDisclaimer, { type InfoDisclaimerProps } from '../src/index'

const defaultArgs: InfoDisclaimerProps = {
  id: 'info-disclaimer-default',
  disclaimer: 'Add your disclaimer text here',
}

export default {
  title: 'feedback/InfoDisclaimer',
  args: defaultArgs,
}

const Template = (args: InfoDisclaimerProps) => {
  return (
    <>
      <InfoDisclaimer {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: InfoDisclaimerProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
