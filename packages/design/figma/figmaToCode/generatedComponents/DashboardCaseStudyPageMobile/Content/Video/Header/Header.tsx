import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <HowIMade100In1HourText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '321px',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </Box>
  )
}

const HowIMade100In1HourText = () => {
  return (
    <UsewebText
      text={'How I made 100$ in 1 hour'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 19,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'center',
      }}
    />
  )
}
