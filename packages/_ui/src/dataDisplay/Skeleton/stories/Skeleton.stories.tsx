import React from 'react'

import Skeleton from '../src/index'

export default {
  title: 'Data Display/Skeleton',
}

const Template = () => {
  return (
    <>
      <div>
        Skeleton
        <Skeleton loading circle>
          <p
            style={{
              width: '200px',
            }}
          >
            hello
          </p>
        </Skeleton>
      </div>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}
