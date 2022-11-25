import React from 'react'
import Box from '@useweb/ui/Box'

import FullLogo from './containers/FullLogo/FullLogo'

export default function LogoArea() {
  return (
    <Wrapper>
      <FullLogo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='LogoArea'
      sx={{
        display: 'grid',
        width: '172px',
        height: '32px',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
