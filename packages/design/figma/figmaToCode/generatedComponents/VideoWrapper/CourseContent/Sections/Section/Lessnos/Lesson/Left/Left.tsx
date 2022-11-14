import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from './Vector/Vector'

export default function Left() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '13.47px', height: '13.47px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 13.46826171875 13.46826171875'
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
        width: '184.14px',
        height: '22px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '16.8354434967041px',
        alignItems: 'center',
        alignContent: 'center',
        paddingRight: '16.8354434967041px',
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
        fontSize: 13,
        fontFamily: 'Poppins',
        lineHeight: '21.04430389404297px',
        textAlign: 'left',
      }}
    />
  )
}
