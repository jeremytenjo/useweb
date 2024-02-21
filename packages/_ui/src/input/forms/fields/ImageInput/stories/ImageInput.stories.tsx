//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'

import ImageInput, { type ImageInputProps } from '../src/index.js'

const defaultArgs: ImageInputProps<any> = {
  name: 'ImageInput',
  alt: 'ImageInput',
  defaultImage: '',
}

export default {
  title: 'input/forms/fields/ImageInput',
  component: ImageInput,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: ImageInputProps<any>) => {
  return (
    <>
      <ImageInput {...(args as any)} />
    </>
  )
}

export const Default = {
  render: (args: ImageInputProps<any>) => {
    return <Template {...args} />
  },
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } satisfies ImageInputProps<any>
// }
