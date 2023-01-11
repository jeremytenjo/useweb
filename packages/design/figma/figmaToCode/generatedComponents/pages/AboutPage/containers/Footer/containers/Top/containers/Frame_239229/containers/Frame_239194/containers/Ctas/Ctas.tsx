import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import Button from '@useweb/ui/Button'

export type CtasProps = any

export default function Ctas() {
  return (
    <Wrapper>
      <Text
        text={`Login`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 700,
          fontSize: 18,
          lineHeight: '27px',
          textAlign: 'center',
        }}
      />
      <Button name='Button'>Start Creating </Button>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Ctas'
      sx={{
        display: 'grid',
        width: '225px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
