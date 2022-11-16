import React from 'react'
import Box from '@useweb/ui/Box'

import VuesaxLinearGift0 from './containers/VuesaxLinearGift/VuesaxLinearGift'

export default function VuesaxLinearGift() {
  return (
    <Wrapper>
      <VuesaxLinearGift0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VuesaxLinearGift'
      sx={{
        display: 'grid',
        width: '12px',
        height: '12px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
