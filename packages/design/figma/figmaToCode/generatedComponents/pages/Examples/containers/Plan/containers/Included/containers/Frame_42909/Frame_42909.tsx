import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './containers/FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export type Frame_42909Props = any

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
    <UsewebBox
      data-id='Frame_42909'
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
    </UsewebBox>
  )
}

const LoginText = () => {
  return (
    <UsewebText
      text={`1 Login`}
      sx={{
        color: 'rgba(246, 247, 249, 1)',
        fontWeight: 400,
        fontSize: 12.126760482788086,
        lineHeight: '20.78873062133789px',
        textAlign: 'center',
      }}
    />
  )
}
