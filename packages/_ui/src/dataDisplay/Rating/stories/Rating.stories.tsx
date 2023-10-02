//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'

import Rating, { type RatingProps } from '../src'

const defaultArgs: RatingProps = {
  name: 'Rating',
  value: 4,
}

export default {
  title: 'dataDisplay/Rating',
  component: Rating,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: RatingProps) => {
  return (
    <>
      <Rating {...args} />
    </>
  )
}

export const Default = {
  render: (args: RatingProps) => {
    return <Template {...args} />
  },
}

const ShortTemplate = (args: RatingProps) => {
  return (
    <>
      <Rating shortStyle {...args} />
    </>
  )
}

export const ShortStyle = {
  render: (args: RatingProps) => {
    return <ShortTemplate {...args} />
  },
  args: {
    reviewsAmount: 3456,
  },
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } as RatingProps
// }
