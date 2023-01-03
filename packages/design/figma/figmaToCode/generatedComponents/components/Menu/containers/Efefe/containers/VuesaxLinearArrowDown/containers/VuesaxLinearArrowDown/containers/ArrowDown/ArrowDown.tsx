import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../icons/Vector/Vector'

export default function ArrowDown() {
  return (
    <Wrapper>
      <VectorIcon sx={{}} viewBox='0 0 7.9200439453125 3.548828125' />
      <VectorIcon1 sx={{}} viewBox='0 0 12 12' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='ArrowDown' sx={{}}>
      {children}
    </UsewebBox>
  )
}
