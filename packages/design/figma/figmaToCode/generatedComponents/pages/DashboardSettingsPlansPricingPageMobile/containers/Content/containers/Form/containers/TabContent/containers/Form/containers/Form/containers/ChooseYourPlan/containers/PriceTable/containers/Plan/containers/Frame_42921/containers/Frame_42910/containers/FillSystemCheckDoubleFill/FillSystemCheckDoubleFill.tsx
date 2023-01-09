import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../../../../../../../../../../../../../icons/Vector/Vector'

export type FillSystemCheckDoubleFillProps = any

export default function FillSystemCheckDoubleFill() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '14.49px', height: '7.95px', color: 'rgba(154, 252, 205, 1)' }}
        viewBox='0 0 14.486785888671875 7.9539794921875'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='FillSystemCheckDoubleFill'
      sx={{
        display: 'grid',
        width: '20.79px',
        height: '20.79px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
