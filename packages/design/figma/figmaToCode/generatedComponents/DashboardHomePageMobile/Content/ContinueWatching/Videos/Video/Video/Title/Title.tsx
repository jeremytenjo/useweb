import React from 'react'
import Box from '@useweb/ui/Box'

import Info from './Info/Info'

export default function Title() {
  return (
    <Wrapper>
      <BlurBackground />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Title'
      sx={{
        display: 'grid',
        position: 'absolute',
        overflow: 'hidden',
        width: '320px',
        height: '71px',
        left: '0px',
        top: '0px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        paddingLeft: '15px',
        paddingRight: '15px',
        paddingTop: '15px',
        paddingBottom: '15px',
      }}
    >
      {children}
    </Box>
  )
}
