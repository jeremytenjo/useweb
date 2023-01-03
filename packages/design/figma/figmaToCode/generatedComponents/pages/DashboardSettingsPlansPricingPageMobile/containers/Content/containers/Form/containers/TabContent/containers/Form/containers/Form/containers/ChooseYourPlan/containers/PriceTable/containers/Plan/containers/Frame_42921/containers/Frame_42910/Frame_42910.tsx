import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './containers/FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export default function Frame_42910() {
  return (
    <Wrapper>
      <FillSystemCheckDoubleFill />
      <PdfAccessSosmedText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_42910' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const PdfAccessSosmedText = () => {
  return <UsewebText text={`2 PDF Access Sosmed`} sx={{}} />
}
