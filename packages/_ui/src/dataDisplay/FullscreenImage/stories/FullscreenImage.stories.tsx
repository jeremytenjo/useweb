//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'

import FullscreenImage, { type FullscreenImageProps } from '../src'

const defaultArgs: FullscreenImageProps = {
  onClose() {
    console.log('onClose')
  },
  open: true,
  src: 'https://static.wikia.nocookie.net/dragonball/images/6/64/Sparking%21_Zero_Cover_Art.jpeg/revision/latest/scale-to-width-down/1000?cb=20240608002218',
}

export default {
  title: 'dataDisplay/FullscreenImage',
  component: FullscreenImage,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: FullscreenImageProps) => {
  return (
    <>
      <FullscreenImage {...args} />
    </>
  )
}

export const Default = {
  render: (args: FullscreenImageProps) => {
    return <Template {...args} />
  },
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } satisfies FullscreenImageProps
// }
