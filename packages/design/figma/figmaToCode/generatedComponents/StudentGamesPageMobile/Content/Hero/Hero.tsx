import React from 'react'
import Box from '@useweb/ui/Box'

import Info from './Info/Info'

export default function Hero() {
  return (
    <Wrapper>
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Hero'
      sx={{
        display: 'grid',
        width: '360px',
        height: '353px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '50px',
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
