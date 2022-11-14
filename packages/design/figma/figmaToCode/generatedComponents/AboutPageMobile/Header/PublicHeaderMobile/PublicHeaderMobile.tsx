import React from 'react'
import Box from '@useweb/ui/Box'

import StartTopButton from './StartTopButton/StartTopButton'
import PublicHeaderMobile1 from './PublicHeaderMobile/PublicHeaderMobile'

export default function PublicHeaderMobile() {
  return (
    <Wrapper>
      <StartTopButton />
      <PublicHeaderMobile1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PublicHeaderMobile'
      sx={{
        display: 'grid',
        width: '360px',
        height: '110.38px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
