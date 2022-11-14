import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <IntroductionToStudioText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '100%',
        height: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </Box>
  )
}

const IntroductionToStudioText = () => {
  return (
    <UsewebText
      text={'Introduction To Studio (Universal)'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '9.16201114654541px',
        textAlign: 'left',
      }}
    />
  )
}
