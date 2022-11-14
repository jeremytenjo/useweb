import React from 'react'
import Box from '@useweb/ui/Box'

import Left from './Left/Left'
import Frame239215 from './Frame239215/Frame239215'

export default function Header() {
  return (
    <Wrapper>
      <Left />
      <Frame239215 />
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
