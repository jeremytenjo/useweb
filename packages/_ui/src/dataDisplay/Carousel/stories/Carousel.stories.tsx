//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Carousel, { type CarouselProps } from '../src/index'

const defaultArgs: CarouselProps = {
  slides: ['asdf', 'asdf', 'asdf'],
  options: { loop: true },
}

export default {
  title: 'dataDisplay/Carousel',
  args: defaultArgs,
}

const Template = (args: CarouselProps) => {
  return (
    <>
      <Carousel {...args}>asdf</Carousel>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: CarouselProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }


