import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../../../../../../../../../../../icons/Vector/Vector'

export type KeyboardArrowRightProps = any

export default function KeyboardArrowRight() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '7.66px', height: '12.4px', color: 'rgba(155, 214, 9, 1)' }}
        viewBox='0 0 7.658935546875 12.40313720703125'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='KeyboardArrowRight'
      sx={{
        display: 'grid',
        width: '24.81px',
        height: '24.81px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
