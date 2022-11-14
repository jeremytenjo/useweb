import React from 'react'
import Box from '@useweb/ui/Box'

import PublicHeaderMobile from './PublicHeaderMobile/PublicHeaderMobile'

export default function Header() {
  return (
    <Wrapper>
      <PublicHeaderMobile />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '360px',
        height: '108.38px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
