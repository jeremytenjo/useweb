import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame239212 from './Frame239212/Frame239212'

export default function Tile() {
  return (
    <Wrapper>
      <Frame239212 />
      <LearnByBuldingAFunGaText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Tile'
      sx={{
        display: 'grid',
        width: '232px',
        height: '47px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '4px',
      }}
    >
      {children}
    </Box>
  )
}

const LearnByBuldingAFunGaText = () => {
  return (
    <UsewebText
      text={'Learn by bulding a fun game'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '16px',
        textAlign: 'left',
      }}
    />
  )
}
