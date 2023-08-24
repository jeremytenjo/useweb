//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'

import SectionHeader, { type SectionHeaderProps } from '../src'

const defaultArgs: SectionHeaderProps = {
  title: 'This is my title',
  subTitle: 'Hello sub title here',
}

export default {
  title: 'data Display/SectionHeader/SectionHeader',
  component: SectionHeader,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: SectionHeaderProps) => {
  return (
    <>
      <SectionHeader {...args} />
    </>
  )
}

export const Default = {
  render: (args: SectionHeaderProps) => {
    return <Template {...args} />
  },
}

export const Loading = {
  ...Default,
  args: {
    ...defaultArgs,
    loading: true,
  } as SectionHeaderProps,
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } as SectionHeaderProps
// }
