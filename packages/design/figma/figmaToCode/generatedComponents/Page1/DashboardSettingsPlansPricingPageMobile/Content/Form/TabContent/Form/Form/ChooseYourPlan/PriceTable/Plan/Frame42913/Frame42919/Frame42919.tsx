import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame42918 from './Frame42918/Frame42918'

export default function Frame42919() {
  return (
    <Wrapper>
      <Frame42918 />
      <ForMostBusinessesText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42919'
      sx={{
        display: 'grid',
        width: '236.61px',
        height: '125.39px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10.394365310668945px',
      }}
    >
      {children}
    </Box>
  )
}

const ForMostBusinessesText = () => {
  return (
    <UsewebText
      text={
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris nulla tellus'
      }
      sx={{
        color: 'rgba(60, 67, 83, 1)',
        backgroundColor: 'rgba(60, 67, 83, 1)',
        fontWeight: 400,
        fontSize: 14,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '20.78873062133789px',
      }}
    />
  )
}
