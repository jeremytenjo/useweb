//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import ReactJson from '../src/ReactJson/ReactJson'

import { useUrlReader, type UrlReaderProps } from './method'
import Docs from './urlReader.docs'

const defaultArgs: UrlReaderProps = {
  url: 'https://assets.website-files.com/6230cce907f5a55f9a4b0e6f/6230cce907f5a50b984b1855_tiktok1.PNG',
}

export default {
  title: 'media/urlReader',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args) => {
  const data = useUrlReader(args)

  if (data.loading) return <p>Loading....</p>

  return (
    <>
      <p>Result:</p>
      <ReactJson json={data.result} />

      <br />
      {data.result?.file && <img src={data.result.file} />}
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: UrlReaderProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
