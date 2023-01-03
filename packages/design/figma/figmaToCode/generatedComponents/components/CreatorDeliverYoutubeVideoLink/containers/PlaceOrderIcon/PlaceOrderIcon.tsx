import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import DocumentIcon from '../../../../icons/Document/Document'

export default function PlaceOrderIcon() {
  return (
    <Wrapper>
      <DocumentIcon sx={{}} viewBox='0 0 20 28' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='PlaceOrderIcon' sx={{}}>
      {children}
    </UsewebBox>
  )
}
