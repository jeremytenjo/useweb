import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import CheckwhiteIcon from '../../../../../../../../../../icons/Checkwhite/Checkwhite'

export type FillSystemCheckDoubleFillProps = any

export default function FillSystemCheckDoubleFill() {
  return (
    <Wrapper>
      <CheckwhiteIcon
        sx={{ width: '14.49px', height: '7.95px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 14.48681640625 7.9541015625'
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
