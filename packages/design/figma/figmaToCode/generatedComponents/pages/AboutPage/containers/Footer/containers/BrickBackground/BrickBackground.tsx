import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import BrickBackgroundIcon from '../../../../../../icons/BrickBackground/BrickBackground'

export type BrickBackgroundProps = any

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon
        sx={{ width: '1619px', height: '837px' }}
        viewBox='0 0 1619 837'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='BrickBackground'
      sx={{
        display: 'grid',
        width: '1619px',
        height: '837px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
