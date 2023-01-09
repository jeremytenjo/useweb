import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './containers/FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export type Frame_42912Props = any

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
    <UsewebBox
      data-id='Frame_42912'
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

const PrioritySupportText = () => {
  return (
    <UsewebText
      text={`Priority Support`}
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
