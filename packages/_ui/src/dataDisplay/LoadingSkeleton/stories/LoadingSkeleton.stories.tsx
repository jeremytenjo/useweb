import React from 'react'

import LoadingSkeleton from '../src/index'

export default {
  title: 'Data Display/LoadingSkeleton',
}

const Template = (args) => {
  return (
    <>
      <LoadingSkeleton
        sx={{
          display: 'flex',
          gap: 2,
        }}
      >
        <LoadingSkeleton.Shape
          sx={{
            height: `100px`,
            width: `100px`,
          }}
        />

        <br />

        <LoadingSkeleton.Shape
          sx={{
            height: `100px`,
            width: `100px`,
          }}
        />

        <br />

        <LoadingSkeleton.Shape
          sx={{
            height: `100px`,
            width: `100px`,
          }}
        />
      </LoadingSkeleton>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}
