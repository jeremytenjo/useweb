//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Accordion, { type AccordionProps } from '../src/index'

const defaultArgs: AccordionProps = {
  wrapperProps: {
    sx: { color: 'green' },
  },
  header: {
    children: 'header',
  },
  children: 'content',
}

export default {
  title: 'Data Display/Accordion',
  args: defaultArgs,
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
