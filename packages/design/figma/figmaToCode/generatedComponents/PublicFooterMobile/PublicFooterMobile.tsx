import React from 'react'
import Box from '@useweb/ui/Box'

import Logo from './Logo/Logo'
import Ctas from './Ctas/Ctas'
import BrickBackground from './BrickBackground/BrickBackground'

export default function PublicFooterMobile() {
  return (
    <Wrapper>
      <Logo />
      <Ctas />
      <BrickBackground />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PublicFooterMobile'
      sx={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '60px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}
