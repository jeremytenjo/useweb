import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Header from './Header/Header'

export default function Left() {
  return (
    <Wrapper>
      <Header />
      <ChangeHowYouPayForYoText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Left'
      sx={{
        display: 'grid',
        width: '261px',
        height: '60px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const ChangeHowYouPayForYoText = () => {
  return (
    <UsewebText
      text={'Change how you pay for your plan'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
