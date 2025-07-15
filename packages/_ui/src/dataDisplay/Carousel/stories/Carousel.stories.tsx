//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Carousel, { type CarouselProps } from '../src/index'

const defaultArgs: CarouselProps = {
  slides: [
    <img key={Math.random()} src='https://placehold.co/151' alt='placeholder' />,
    <img key={Math.random()} src='https://placehold.co/152' alt='placeholder' />,
    <img key={Math.random()} src='https://placehold.co/153' alt='placeholder' />,
    <img key={Math.random()} src='https://placehold.co/154' alt='placeholder' />,
    <img key={Math.random()} src='https://placehold.co/155' alt='placeholder' />,
    <img key={Math.random()} src='https://placehold.co/156' alt='placeholder' />,
    <img key={Math.random()} src='https://placehold.co/157' alt='placeholder' />,
    <img key={Math.random()} src='https://placehold.co/158' alt='placeholder' />,
  ],
  emblaOptions: {
    loop: true,
  },
}

export default {
  title: 'dataDisplay/Carousel',
  args: defaultArgs,
}

const Template = (args: CarouselProps) => {
  return (
    <>
      <Carousel {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// CenterSlide
const CenterSlideArgs: CarouselProps = {
  ...defaultArgs,
  slideVariant: 'centered',
}

export const CenterSlide = {
  ...Default,
  args: CenterSlideArgs,
}

// FullWidthSlide
const FullWidthSlideArgs: CarouselProps = {
  ...defaultArgs,
  slideVariant: 'fullWidth',
}

export const FullWidthSlide = {
  ...Default,
  args: FullWidthSlideArgs,
}
