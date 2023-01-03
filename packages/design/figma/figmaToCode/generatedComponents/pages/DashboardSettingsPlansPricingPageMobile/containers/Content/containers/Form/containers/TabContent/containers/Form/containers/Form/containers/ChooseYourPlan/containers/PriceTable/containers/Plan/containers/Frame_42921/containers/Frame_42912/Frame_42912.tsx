import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './containers/FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export default function Frame_42912() {
  return (
    <Wrapper>
      <FillSystemCheckDoubleFill />
      <PrioritySupportText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_42912' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const PrioritySupportText = () => {
  return <UsewebText text={`Priority Support`} sx={{}} />
}
