import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../icons/Vector/Vector'

export default function ArrowRight() {
  return (
    <Wrapper>
      <VectorIcon sx={{}} viewBox='0 0 3.5487060546875 7.919921875' />
      <VectorIcon1 sx={{}} viewBox='0 0 12 12' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='ArrowRight' sx={{}}>
      {children}
    </UsewebBox>
  )
}
