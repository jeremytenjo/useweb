//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import InfoItem, { type InfoItemProps } from '../src/index'

const defaultArgs: InfoItemProps = {
  title: 'Info Item Title',
}

export default {
  title: 'dataDisplay/InfoItem',
  args: defaultArgs,
}

const Template = (args: InfoItemProps) => {
  return (
    <>
      <InfoItem {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: InfoItemProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
