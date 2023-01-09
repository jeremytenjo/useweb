import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../icons/Vector/Vector'

export type ArrowRightProps = any

export default function ArrowRight() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '3.55px', height: '7.92px' }}
        viewBox='0 0 3.5487060546875 7.919921875'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='ArrowRight'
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
