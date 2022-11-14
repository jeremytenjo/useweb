import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Text() {
  return (
    <Wrapper>
      <Text0Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Text'
      sx={{
        display: 'grid',
        width: '32px',
        height: '23px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Text0Text = () => {
  return (
    <UsewebText
      text={'Login'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '22.5px',
        textAlign: 'left',
      }}
    />
  )
}
