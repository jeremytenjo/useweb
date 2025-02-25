import React from 'react'

import B from '../../../sb/variationBlock/index'
import Day from '../day.index'

export default {
  title: 'Dates/Day',
}

const Variations = () => {
  return (
    <>
      <B title='Default'>
        <Day />
      </B>

      <B title='Status'>
        <Day statuses={['accepted', 'rejected', 'pending']} />
      </B>

      <B title='isCurrentDay'>
        <Day isCurrentDay />
      </B>

      <B title='gray'>
        <Day gray />
      </B>

      <B title='isActive'>
        <Day isActive />
      </B>
    </>
  )
}

const Template = (args) => {
  return (
    <>
      <Variations {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}
