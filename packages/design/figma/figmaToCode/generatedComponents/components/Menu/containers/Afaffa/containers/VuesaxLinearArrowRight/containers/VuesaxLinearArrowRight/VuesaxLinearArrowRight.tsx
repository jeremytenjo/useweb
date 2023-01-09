import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import ArrowRight from './containers/ArrowRight/ArrowRight'

export type VuesaxLinearArrowRightProps = any

export default function VuesaxLinearArrowRight() {
  return (
    <Wrapper>
      <ArrowRight />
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
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
