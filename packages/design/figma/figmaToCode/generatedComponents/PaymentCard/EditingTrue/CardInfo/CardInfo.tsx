import React from 'react'
import Box from '@useweb/ui/Box'

import Info from './Info/Info'
import CtAs from './CtAs/CtAs'

export default function CardInfo() {
  return (
    <Wrapper>
      <Info />
      <CtAs />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CardInfo'
      sx={{
        display: 'grid',
        width: '100%',
        height: '110px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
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
