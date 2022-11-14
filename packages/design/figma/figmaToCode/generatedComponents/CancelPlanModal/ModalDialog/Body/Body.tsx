import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Body() {
  return (
    <Wrapper>
      <ThisIsPlaceHolderTexText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Body'
      sx={{
        display: 'grid',
        width: '552px',
        height: '44px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingBottom: '24px',
      }}
    >
      {children}
    </Box>
  )
}

const ThisIsPlaceHolderTexText = () => {
  return (
    <UsewebText
      text={'You will be set back to a free plan with limited access to courses.'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
