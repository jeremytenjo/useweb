//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Avatar from '@useweb/ui/Avatar'

import AvatarGroup, { type AvatarGroupProps } from '../src/index'

const defaultArgs: AvatarGroupProps = {
  children: [
    <Avatar key={Math.random()} alt='' src='https://placehold.co/400' />,
    <Avatar key={Math.random()} alt='' src='https://placehold.co/400' />,
    <Avatar key={Math.random()} alt='' src='https://placehold.co/400' />,
    <Avatar key={Math.random()} alt='' src='https://placehold.co/400' />,
  ],
}

export default {
  title: 'dataDisplay/AvatarGroup',
  args: defaultArgs,
}

const Template = (args: AvatarGroupProps) => {
  return (
    <>
      <AvatarGroup {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: AvatarGroupProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
