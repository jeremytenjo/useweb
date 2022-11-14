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
        width: '100%',
        height: '154.83px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '12.825201988220215px',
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
        width: '100%',
        color: 'rgba(172, 180, 195, 1)',
        fontWeight: 400,
        fontSize: 14.962736129760742,
        fontFamily: 'Poppins',
        lineHeight: '25.65040397644043px',
        textAlign: 'left',
      }}
    />
  )
}
