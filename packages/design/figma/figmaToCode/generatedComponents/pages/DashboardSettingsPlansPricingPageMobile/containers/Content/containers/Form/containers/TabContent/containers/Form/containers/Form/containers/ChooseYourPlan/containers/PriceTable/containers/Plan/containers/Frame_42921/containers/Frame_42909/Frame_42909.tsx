import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './containers/FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export default function Frame_42909() {
  return (
    <Wrapper>
      <FillSystemCheckDoubleFill />
      <StudentsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_42909' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const StudentsText = () => {
  return <UsewebText text={`200 Students`} sx={{}} />
}
