//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import ProfilePhotoMenu, { type ProfilePhotoMenuProps } from '../src/index'

const defaultArgs: ProfilePhotoMenuProps = {
  photoUrl: 'https://example.com/photo.jpg',
  alt: 'Profile Photo',
  items: [<>hello</>],
}

export default {
  title: 'dataDisplay/ProfilePhotoMenu',
  args: defaultArgs,
}

const Template = (args: ProfilePhotoMenuProps) => {
  return (
    <>
      <ProfilePhotoMenu {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: ProfilePhotoMenuProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
