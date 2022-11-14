import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Tile() {
  return (
    <Wrapper>
      <DarkKnightText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Tile'
      sx={{
        display: 'grid',
        width: '100%',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '9px',
      }}
    >
      {children}
    </Box>
  )
}

const DarkKnightText = () => {
  return (
    <UsewebText
      text={'Dark Knight'}
      sx={{
        width: '100%',
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 19,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
