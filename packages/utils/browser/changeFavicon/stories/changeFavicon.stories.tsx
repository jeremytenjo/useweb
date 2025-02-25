//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import changeFavicon, { type ChangeFaviconProps } from '../src/index'

const defaultArgs: ChangeFaviconProps = {
  iconUrl: 'https://www.flaticon.com/svg/static/icons/svg/3199/3199830.svg',
}

export default {
  title: 'packages/utils/browser/changeFavicon',
  args: defaultArgs,
}

const Template = (args: ChangeFaviconProps) => {
  const fn = async () => {
    return changeFavicon(args)
  }

  return (
    <>
      <AsyncTester fn={fn} autoExec />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: ChangeFaviconProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
