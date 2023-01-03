import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import BrickBackgroundIcon from '../../../../../../icons/BrickBackground/BrickBackground'

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon sx={{}} viewBox='0 0 1619 837' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='BrickBackground' sx={{}}>
      {children}
    </UsewebBox>
  )
}
