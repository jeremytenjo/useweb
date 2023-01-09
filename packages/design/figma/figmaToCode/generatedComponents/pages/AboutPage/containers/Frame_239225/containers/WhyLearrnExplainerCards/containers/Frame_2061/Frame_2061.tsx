import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_2048 from './containers/Frame_2048/Frame_2048'
import Frame_2049 from './containers/Frame_2049/Frame_2049'
import Frame_2050 from './containers/Frame_2050/Frame_2050'

export type Frame_2061Props = any

export default function Frame_2061() {
  return (
    <Wrapper>
      <Frame_2048 />
      <Frame_2049 />
      <Frame_2050 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_2061'
      sx={{
        display: 'grid',
        width: '1200.78px',
        height: '440.04px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '80px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
