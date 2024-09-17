//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import TextWithLinks, { type TextWithLinksProps } from '../src/index'

const defaultArgs: TextWithLinksProps = {
  name: 'TextWithLinks',
}

export default {
  title: 'dataDisplay/TextWithLinks',
  args: defaultArgs,
}

const Template = (args: TextWithLinksProps) => {
  return (
    <>
      <TextWithLinks {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: TextWithLinksProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
