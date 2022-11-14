import React from 'react'
import Box from '@useweb/ui/Box'

import Buttons from './Buttons/Buttons'

export default function Footer() {
  return (
    <Wrapper>
      <Buttons />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Footer'
      sx={{
        display: 'grid',
        width: '600px',
        height: '68px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'end',
        alignContent: 'start',
        paddingLeft: '16px',
        paddingRight: '16px',
        paddingTop: '16px',
        paddingBottom: '16px',
      }}
    >
      {children}
    </Box>
  )
}
