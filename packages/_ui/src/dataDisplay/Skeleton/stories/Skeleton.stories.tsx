import React from 'react'

import BoxWithSkeleton from '../src/index'

export default {
  title: 'Data Display/BoxWithSkeleton',
}

const Template = () => {
  return (
    <>
      <BoxWithSkeleton loading>asdfasdf</BoxWithSkeleton>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}
