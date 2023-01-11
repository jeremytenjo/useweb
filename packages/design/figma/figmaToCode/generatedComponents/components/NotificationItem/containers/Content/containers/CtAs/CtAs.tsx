import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export type CtAsProps = any

export default function CtAs() {
  return (
    <Wrapper>
      <UsewebButton name='Button'>Reply</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CtAs'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '30px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
