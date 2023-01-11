import React from 'react'
import Box from '@useweb/ui/Box'
import Button from '@useweb/ui/Button'

export type CtaProps = any

export default function Cta() {
  return (
    <Wrapper>
      <Button name='Button'>Report</Button>
      <Button name='Button1'>Cancel</Button>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Cta'
      sx={{
        display: 'grid',
        width: '100%',
        height: '35px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
