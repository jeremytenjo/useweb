//https://storybook.js.org/docs/react/writing-docs/docs-page

import TextWithLinks, { type TextWithLinksProps } from '../src/index'

const defaultArgs: TextWithLinksProps = {
  content: [
    {
      text: {
        text: 'Read the',
      },
      link: {
        href: '#',
        text: 'documentation',
      },
    },
  ],
}

export default {
  title: 'dataDisplay/TextWithLinks',
  args: defaultArgs,
}

const Template = (args: TextWithLinksProps) => {
  return (
    <>
      <TextWithLinks {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: TextWithLinksProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
