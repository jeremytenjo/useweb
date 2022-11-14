import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Tile() {
  return (
    <Wrapper>
      <GamesText />
      <LearnByBuldingFunGamText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Tile'
      sx={{
        display: 'grid',
        width: '197px',
        height: '49px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}

const GamesText = () => {
  return (
    <UsewebText
      text={'Games'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 22,
        fontFamily: 'Poppins',
        lineHeight: '33px',
        textAlign: 'left',
      }}
    />
  )
}

const LearnByBuldingFunGamText = () => {
  return (
    <UsewebText
      text={'Learn by bulding fun games'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '16px',
        textAlign: 'left',
      }}
    />
  )
}
