import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function LessnEck() {
  return (
    <Wrapper>
      <AdvancedText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='LessnEck'
      sx={{
        display: 'grid',
        width: '73px',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const AdvancedText = () => {
  return (
    <UsewebText
      text={'Advanced'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
