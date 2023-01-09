import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import BrickBackgroundIcon from '../../../../../../icons/BrickBackground/BrickBackground'

export type BrickBackgroundProps = any

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon
        sx={{ width: '1918.67px', height: '62.59px' }}
        viewBox='0 0 1918.66650390625 62.587158203125'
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
        width: '1918.67px',
        height: '62.59px',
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
