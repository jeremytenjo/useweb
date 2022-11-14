import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Difficulty() {
  return (
    <Wrapper>
      <BeginnerText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Difficulty'
      sx={{
        display: 'grid',
        width: '62.18px',
        height: '15px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </Box>
  )
}

const BeginnerText = () => {
  return (
    <UsewebText
      text={'Beginner'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 400,
        fontSize: 13.176469802856445,
        fontFamily: 'Poppins',
        lineHeight: '14.117646217346191px',
        textAlign: 'left',
      }}
    />
  )
}
