import React from 'react'
import Box from '@useweb/ui/Box'

import IconSettinsIcon from './IconSettins/IconSettins'

export default function IconSettings() {
  return (
    <Wrapper>
      <IconSettinsIcon
        sx={{ width: '18px', height: '18.55px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 18 18.55322265625'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconSettings'
      sx={{ color: 'rgba(255, 255, 255, 1)', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
