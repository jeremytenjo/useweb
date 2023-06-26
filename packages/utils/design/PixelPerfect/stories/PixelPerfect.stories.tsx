//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { PixelPerfect, type PixelPerfectProps } from './component'
import designImage from './Home-Page-Mobile.png'
import designImageDesktop from './Home-Page-Desktop.png'

const defaultArgs: PixelPerfectProps = {
  assets: [
    {
      width: 0,
      url: designImage,
    },
    {
      width: 1200,
      url: designImageDesktop,
    },
  ],
}

export default {
  title: 'design/PixelPerfect',
  args: defaultArgs,
}

const Template = (args) => {
  return (
    <>
      <PixelPerfect {...args} />
      hello
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const variantArgs: PixelPerfectProps = {
  assets: [
    {
      width: 0,
      url: '',
    },
    {
      width: 1920,
      url: '',
    },
  ],
}

export const EmptyImage = {
  ...Default,
  args: variantArgs,
}
