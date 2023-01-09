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
        width: '3.55px',
        height: '7.92px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
