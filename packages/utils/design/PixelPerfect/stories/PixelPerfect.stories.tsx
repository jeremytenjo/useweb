//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { PixelPerfect, type PixelPerfectProps } from './component'
import Docs from './PixelPerfect.docs'
import designImage from './Home-Page-Mobile.png'

const defaultArgs: PixelPerfectProps = {
  designImage,
}

export default {
  title: 'design/PixelPerfect',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args) => {
  return (
    <>
      <PixelPerfect {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: PixelPerfectProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
