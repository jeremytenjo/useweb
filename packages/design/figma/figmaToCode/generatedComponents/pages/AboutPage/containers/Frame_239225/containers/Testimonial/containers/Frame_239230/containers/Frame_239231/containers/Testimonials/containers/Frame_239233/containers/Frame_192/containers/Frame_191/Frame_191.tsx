import React from 'react'
import Box from '@useweb/ui/Box'
import Button from '@useweb/ui/Button'

export type Frame_191Props = any

export default function Frame_191() {
  return (
    <Wrapper>
      <Button name='ButtonMain'>Previous</Button>
      <Button name='ButtonMain1'>Next</Button>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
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
    </Box>
  )
}
