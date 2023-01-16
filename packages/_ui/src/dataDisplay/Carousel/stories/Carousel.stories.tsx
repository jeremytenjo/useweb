//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Carousel, { type CarouselProps } from '../src/index'

import Docs from './Carousel.docs'

const defaultArgs: CarouselProps = {
  loop: true,
  cols: 2,
  rows: 1,
  gap: 10,
}

export default {
  title: 'data Display/Carousel',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args: CarouselProps) => {
  return (
    <>
      <Carousel {...args}>
        <Carousel.Item>
          <img width='100%' src='https://picsum.photos/800/600?random=1' />
        </Carousel.Item>
        <Carousel.Item>
          <img width='100%' src='https://picsum.photos/800/600?random=2' />
        </Carousel.Item>
        <Carousel.Item>
          <img width='100%' src='https://picsum.photos/800/600?random=3' />
        </Carousel.Item>
      </Carousel>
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
