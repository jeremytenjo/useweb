import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Gift from './containers/Gift/Gift'

export type VuesaxLinearGiftProps = any

export default function VuesaxLinearGift() {
  return (
    <Wrapper>
      <Gift />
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
