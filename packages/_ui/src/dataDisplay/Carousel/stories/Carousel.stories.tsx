//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Image, { ImageProps } from '@useweb/ui/Image'

import Carousel, { type CarouselProps } from '../src/index'

const commomProps: Partial<ImageProps> = {
  width: 300,
  height: 300,
  sx: {
    width: '100%',
    height: '100%',
  },
}

const defaultArgs: CarouselProps = {
  id: 'example-carousel',
  slides: [
    <Image
      key={Math.random()}
      src='https://placehold.co/151'
      alt='placeholder'
      {...commomProps}
    />,
    <Image
      key={Math.random()}
      src='https://placehold.co/152'
      alt='placeholder'
      {...commomProps}
    />,
    <Image
      key={Math.random()}
      src='https://placehold.co/153'
      alt='placeholder'
      {...commomProps}
    />,
    <Image
      key={Math.random()}
      src='https://placehold.co/154'
      alt='placeholder'
      {...commomProps}
    />,
    <Image
      key={Math.random()}
      src='https://placehold.co/155'
      alt='placeholder'
      {...commomProps}
    />,
    <Image
      key={Math.random()}
      src='https://placehold.co/156'
      alt='placeholder'
      {...commomProps}
    />,
    <Image
      key={Math.random()}
      src='https://placehold.co/157'
      alt='placeholder'
      {...commomProps}
    />,
    <Image
      key={Math.random()}
      src='https://placehold.co/158'
      alt='placeholder'
      {...commomProps}
    />,
  ],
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

// MaxWidth
const MaxWidthArgs: CarouselProps = {
  ...defaultArgs,
  maxWidth: '600px',
}

export const MaxWidth = {
  ...Default,
  args: MaxWidthArgs,
}

// Enadle Corner Shadow
const EnableCornerShadowArgs: CarouselProps = {
  ...defaultArgs,
  enableCornerShadows: true,
}

export const EnableCornerShadow = {
  ...Default,
  args: EnableCornerShadowArgs,
}

// Reduce Nav Button Distance
const ReduceNavButtonDistanceArgs: CarouselProps = {
  ...defaultArgs,
  reduceNavButtonDistance: 30,
}

export const ReduceNavButtonDistance = {
  ...Default,
  args: ReduceNavButtonDistanceArgs,
}

// Carousel Thumbnails
const CarouselThumbnailsArgs: CarouselProps = {
  ...defaultArgs,
  ...FullWidthSlideArgs,
  thumbnails: {
    thumbnails: [
      <Image
        key={Math.random()}
        src='https://placehold.co/151'
        alt='thumbnail 1'
        {...commomProps}
      />,
      <Image
        key={Math.random()}
        src='https://placehold.co/152'
        alt='thumbnail 2'
        {...commomProps}
      />,
    ],
  },
}

export const CarouselThumbnails = {
  ...Default,
  args: CarouselThumbnailsArgs,
}

// Carousel Thumbnails
const CarouselThumbnailsLeftArgs: CarouselProps = {
  ...defaultArgs,
  ...FullWidthSlideArgs,
  thumbnails: {
    position: 'left',
    thumbnails: [
      <Image
        key={Math.random()}
        src='https://placehold.co/151'
        alt='thumbnail 1'
        {...commomProps}
      />,
      <Image
        key={Math.random()}
        src='https://placehold.co/152'
        alt='thumbnail 2'
        {...commomProps}
      />,
    ],
  },
}

export const CarouselThumbnailsLeft = {
  ...Default,
  args: CarouselThumbnailsLeftArgs,
}
