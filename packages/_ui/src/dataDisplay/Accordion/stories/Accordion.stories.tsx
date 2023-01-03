//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Accordion, { type AccordionProps } from '../src/index'

import Docs from './Accordion.docs'

const defaultArgs: AccordionProps = {
  accordions: [
    {
      header: {
        children: 'header',
      },
      content: {
        children: 'content',
      },
    },
  ],
}

export default {
  title: 'Data Display/Accordion',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args: typeof defaultArgs) => {
  return (
    <>
      <Accordion {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: AccordionProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
