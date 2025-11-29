//https://storybook.js.org/docs/react/writing-docs/docs-page

import LinkTab, { type LinkTabProps } from '../src/index'

const defaultArgs: LinkTabProps = {
  label: 'Home',
}

export default {
  title: 'navigation/LinkTab',
  args: defaultArgs,
}

const Template = (args: LinkTabProps) => {
  return (
    <>
      <LinkTab {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: LinkTabProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
