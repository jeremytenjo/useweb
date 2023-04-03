import React from 'react'

import Skeleton from '../src/index'

export default {
  title: 'Data Display/Skeleton',
}

const Template = () => {
  return (
    <>
      <Skeleton loading>asdfasdf</Skeleton>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}
