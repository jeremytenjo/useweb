import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Cta from './Cta/Cta'

export default function Info() {
  return (
    <Wrapper>
      <DiscoverMillionCouText />
      <Cta />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Info'
      sx={{
        display: 'grid',
        width: '323.2px',
        height: '330px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const DiscoverMillionCouText = () => {
  return (
    <UsewebText
      text={'Be one of 9012091212 StudentsWho Have Successfully Launched A Game'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 27,
        fontFamily: 'Poppins',
        lineHeight: '41.558040618896484px',
        textAlign: 'center',
      }}
    />
  )
}
