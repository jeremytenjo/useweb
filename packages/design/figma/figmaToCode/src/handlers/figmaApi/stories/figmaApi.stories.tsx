//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import figmaApi, { type FigmaApiProps } from '../figmaApi'

import Docs from './figmaApi.docs'

const defaultArgs: FigmaApiProps = {
  personalAccessToken: process.env.FIGMA_API_PERSONAL_ACCESS_TOKEN as string,
  fetch: window.fetch.bind(window),
  // https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=102%3A103 Home Page
  figmaFileId: 'RtKeMMXoXeIytVrKIFhD5z',
  pageName: 'Page 1',
}

export default {
  title: 'design/FigmaToCode/Figma API',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args: FigmaApiProps) => {
  const fn = async () => figmaApi(args)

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

// const variantArgs: FigmaApiProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
