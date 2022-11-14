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
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '360px',
        height: '826.9px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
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
