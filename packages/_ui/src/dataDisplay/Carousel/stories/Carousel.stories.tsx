//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Carousel, { type CarouselProps } from '../src/index'

const defaultArgs: CarouselProps = {
  slides: [
    <img key={1} src='https://via.placeholder.com/151' alt='placeholder' />,
    <img key={2} src='https://via.placeholder.com/152' alt='placeholder' />,
    <img key={3} src='https://via.placeholder.com/153' alt='placeholder' />,
    <img key={4} src='https://via.placeholder.com/154' alt='placeholder' />,
  ],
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
