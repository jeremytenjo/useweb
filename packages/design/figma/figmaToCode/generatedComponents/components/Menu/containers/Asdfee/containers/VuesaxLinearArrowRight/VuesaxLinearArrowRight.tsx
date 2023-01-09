import React from 'react'
import UsewebBox from '@useweb/ui/Box'

export type VuesaxLinearArrowRightProps = any

export default function VuesaxLinearArrowRight() {
  return (
    <Wrapper>
      <VuesaxLinearArrowRight />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='VuesaxLinearArrowRight'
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
