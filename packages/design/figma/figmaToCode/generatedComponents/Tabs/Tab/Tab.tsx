import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Tab() {
  return (
    <Wrapper>
      <NemeText />
      <Caret />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Tab'
      sx={{ backgroundColor: 'rgba(0, 0, 0, 0)', gridAutoFlow: 'row', gridGap: '10px' }}
    >
      {children}
    </Box>
  )
}

const NemeText = () => {
  return (
    <UsewebText
      text={'Profile details'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
