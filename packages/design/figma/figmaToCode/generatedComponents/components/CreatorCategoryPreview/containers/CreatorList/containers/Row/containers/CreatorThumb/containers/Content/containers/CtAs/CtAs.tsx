import React from 'react'
import Box from '@useweb/ui/Box'
import Button from '@useweb/ui/Button'

export type CtAsProps = any

export default function CtAs() {
  return (
    <Wrapper>
      <Button name='MakeOfferButton'>Make offer</Button>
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
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}
