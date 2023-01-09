import React from 'react'
import UsewebBox from '@useweb/ui/Box'

export type VuesaxLinearArrowDownProps = any

export default function VuesaxLinearArrowDown() {
  return (
    <Wrapper>
      <VuesaxLinearArrowDown />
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
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
