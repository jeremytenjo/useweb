//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import googleIdentityService, { type GoogleIdentityServiceProps } from '../src/index'

import Docs from './googleIdentityService.docs'

const defaultArgs: GoogleIdentityServiceProps = {
  name: 'googleIdentityService',
}

export default {
  title: 'apis/google/googleIdentityService',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args: GoogleIdentityServiceProps) => {
  const fn = async () => googleIdentityService(args)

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

// const variantArgs: GoogleIdentityServiceProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
