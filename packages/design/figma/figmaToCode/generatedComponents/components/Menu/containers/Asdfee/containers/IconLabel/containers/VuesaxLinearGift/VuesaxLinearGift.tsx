import React from 'react'
import UsewebBox from '@useweb/ui/Box'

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
    <UsewebBox
      data-id='VuesaxLinearGift'
      sx={{
        display: 'grid',
        width: '12px',
        height: '12px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
