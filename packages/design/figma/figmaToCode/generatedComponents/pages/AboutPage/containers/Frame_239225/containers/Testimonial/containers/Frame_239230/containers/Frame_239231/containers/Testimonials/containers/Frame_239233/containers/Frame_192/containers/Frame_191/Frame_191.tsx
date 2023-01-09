import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export type Frame_191Props = any

export default function Frame_191() {
  return (
    <Wrapper>
      <UsewebButton name='ButtonMain'>Previous</UsewebButton>
      <UsewebButton name='ButtonMain1'>Next</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_191'
      sx={{
        display: 'grid',
        width: '215.49px',
        height: '37.21px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8.268750190734863px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
