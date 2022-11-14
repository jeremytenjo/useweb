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
        height: '498px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const DiscoverMillionCouText = () => {
  return (
    <UsewebText
      text={'Learn to CreateRoblox games'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 100,
        fontSize: 38,
        fontFamily: 'Inter',
        lineHeight: '43.558040618896484px',
        textAlign: 'left',
      }}
    />
  )
}
