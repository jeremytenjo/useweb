//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'

import ActionBox, { type ActionBoxProps } from '../src'

const defaultArgs: ActionBoxProps = {
  headerProps: {
    title: 'This is my title',
    subTitle: 'This is my subtitle',
  },
  children: <>Hello Action Box</>,
  title: 'This is my title',
  ctas: (
    <>
      <button>CTA 1</button>
      <button>CTA 2</button>
    </>
  ),
}

export default {
  title: 'dataDisplay/ActionBox/ActionBox',
  component: ActionBox,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: ActionBoxProps) => {
  return (
    <>
      <ActionBox {...args} />
    </>
  )
}

export const Default = {
  render: (args: ActionBoxProps) => {
    return <Template {...args} />
  },
}

export const Loading = {
  ...Default,
  args: {
    ...defaultArgs,
    loading: true,
  } as ActionBoxProps,
}

export const NoCtas = {
  ...Default,
  args: {
    ...defaultArgs,
    hideCTAs: true,
  } as ActionBoxProps,
}

export const NoHeader = {
  ...Default,
  args: {
    ...defaultArgs,
    headerProps: undefined,
  } as ActionBoxProps,
}
