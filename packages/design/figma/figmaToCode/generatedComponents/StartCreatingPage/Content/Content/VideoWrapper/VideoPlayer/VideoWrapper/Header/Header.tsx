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
        width: '307px',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        paddingLeft: '5px',
        paddingRight: '5px',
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
        fontSize: 17,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
