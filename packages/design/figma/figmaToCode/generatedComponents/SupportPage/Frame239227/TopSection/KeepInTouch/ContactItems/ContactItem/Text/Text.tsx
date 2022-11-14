import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Text() {
  return (
    <Wrapper>
      <QueensberryStreetNorText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Text'
      sx={{
        display: 'grid',
        width: '127px',
        height: '23px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'end',
        alignContent: 'end',
      }}
    >
      {children}
    </Box>
  )
}

const QueensberryStreetNorText = () => {
  return (
    <UsewebText
      text={'hi@educrat.com'}
      sx={{
        color: 'rgba(115, 118, 149, 1)',
        fontWeight: 400,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '22.5px',
        textAlign: 'left',
      }}
    />
  )
}
