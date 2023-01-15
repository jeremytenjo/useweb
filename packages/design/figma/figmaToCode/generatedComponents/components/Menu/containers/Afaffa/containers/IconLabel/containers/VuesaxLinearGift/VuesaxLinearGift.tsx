import React from 'react'
import Box from '@useweb/ui/Box'

export type VuesaxLinearGiftProps = any

export default function VuesaxLinearGift() {
  return (
    <Wrapper>
      <VuesaxLinearGift />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VuesaxLinearGift'
      sx={{ display: 'grid', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
