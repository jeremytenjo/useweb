import React from 'react'
import Box from '@useweb/ui/Box'
import Button from '@useweb/ui/Button'

export type Frame_42920Props = any

export default function Frame_42920() {
  return (
    <Wrapper>
      <Button name='Button'>Choose Plan</Button>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame_42920'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '235.61px',
        height: '41.79px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </Box>
  )
}
