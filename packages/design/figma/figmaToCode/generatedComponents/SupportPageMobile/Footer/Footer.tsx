import React from 'react'
import Box from '@useweb/ui/Box'

import PublicFooterMobile from './PublicFooterMobile/PublicFooterMobile'

export default function Footer() {
  return (
    <Wrapper>
      <PublicFooterMobile />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Footer'
      sx={{
        display: 'grid',
        width: '365px',
        height: '826.9px',
        color: 'rgba(171, 170, 170, 1)',
        backgroundColor: 'rgba(171, 170, 170, 1)',
        gridAutoFlow: 'column',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
