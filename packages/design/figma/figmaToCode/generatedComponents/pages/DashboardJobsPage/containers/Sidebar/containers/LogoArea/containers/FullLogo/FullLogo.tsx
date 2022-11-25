import React from 'react'
import Box from '@useweb/ui/Box'

import FullLogoIcon from '../../../../../../../../icons/FullLogo/FullLogo'

export default function FullLogo() {
  return (
    <Wrapper>
      <FullLogoIcon
        sx={{ width: '120.12px', height: '18.22px', color: 'rgba(37, 191, 99, 1)' }}
        viewBox='0 0 120.11767578125 18.22412109375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FullLogo'
      sx={{
        display: 'grid',
        width: '120.12px',
        height: '18.22px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
