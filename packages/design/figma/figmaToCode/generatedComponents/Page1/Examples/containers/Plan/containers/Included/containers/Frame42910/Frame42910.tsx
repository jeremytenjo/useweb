import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './containers/FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export default function Frame42910() {
  return (
    <Wrapper>
      <FillSystemCheckDoubleFill />
      <PdfAccessSosmedText1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42910'
      sx={{
        display: 'grid',
        width: '236.61px',
        height: '21px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10.394365310668945px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const PdfAccessSosmedText1 = () => {
  return (
    <UsewebText
      text={'2 PDF Access Sosmed'}
      sx={{
        color: 'rgba(246, 247, 249, 1)',
        fontWeight: 400,
        fontSize: 12.126760482788086,
        fontFamily: 'Poppins',
        lineHeight: '20.78873062133789px',
        textAlign: 'center',
      }}
    />
  )
}
