import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './containers/FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export type Frame_42911Props = any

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
    <UsewebBox
      data-id='Frame_42911'
      sx={{
        display: 'grid',
        width: '236.61px',
        height: '21px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10.394365310668945px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const SupportSystemText = () => {
  return (
    <UsewebText
      text={`1 Support System`}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 400,
        fontSize: 12.126760482788086,
        lineHeight: '20.78873062133789px',
        textAlign: 'center',
      }}
    />
  )
}
