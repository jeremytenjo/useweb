import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './containers/FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export default function Frame_42911() {
  return (
    <Wrapper>
      <FillSystemCheckDoubleFill />
      <SupportSystemText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_42911' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const SupportSystemText = () => {
  return <UsewebText text={`1 Support System`} sx={{}} />
}
