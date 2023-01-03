import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './containers/FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export default function Frame_42909() {
  return (
    <Wrapper>
      <FillSystemCheckDoubleFill />
      <LoginText />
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

const LoginText = () => {
  return <UsewebText text={`1 Login`} sx={{}} />
}
