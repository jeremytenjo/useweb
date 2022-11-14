import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Left from './Left/Left'

export default function Header() {
  return (
    <Wrapper>
      <Left />
      <Lectures1hrText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '100%',
        height: '65px',
        color: 'rgba(0, 51, 98, 1)',
        backgroundColor: 'rgba(0, 51, 98, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        justifyContent: 'space-between',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const Lectures1hrText = () => {
  return (
    <UsewebText
      text={'8 lectures - 1hr'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
