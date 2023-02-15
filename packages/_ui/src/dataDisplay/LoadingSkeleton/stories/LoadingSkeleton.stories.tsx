import React from 'react'

import LoadingSkeleton from '../src/index'

export default {
  title: 'Data Display/LoadingSkeleton',
}

export const Default = {
  render: () => {
    return (
      <LoadingSkeleton>
        <LoadingSkeleton.Shape
          sx={{
            height: `100px`,
            width: `325px`,
          }}
        />

        <br />

        <LoadingSkeleton.Shape
          sx={{
            height: `100px`,
            width: `325px`,
          }}
        />

        <br />

        <LoadingSkeleton.Shape
          sx={{
            height: `100px`,
            width: `325px`,
          }}
        />
      </LoadingSkeleton>
    )
  },
}
