import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from './Vector/Vector'

export default function Left() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '16px', height: '16px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 16 16'
      />
      <IntroductionText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Left'
      sx={{
        display: 'grid',
        width: '203px',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const IntroductionText = () => {
  return (
    <UsewebText
      text={'Scripting Our Pizzeria'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
