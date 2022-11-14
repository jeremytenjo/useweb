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
        height: '765px',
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
      text={'Welcome to SplitBrick, enhance your skills with best Online courses'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 27,
        fontFamily: 'Poppins',
        lineHeight: '41.558040618896484px',
        textAlign: 'left',
      }}
    />
  )
}
