import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import ArrowDown from './containers/ArrowDown/ArrowDown'

export type VuesaxLinearArrowDownProps = any

export default function VuesaxLinearArrowDown() {
  return (
    <Wrapper>
      <ArrowDown />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='VuesaxLinearArrowDown'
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
