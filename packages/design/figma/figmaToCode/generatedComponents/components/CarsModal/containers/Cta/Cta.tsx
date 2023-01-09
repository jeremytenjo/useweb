import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export type CtaProps = any

export default function Cta() {
  return (
    <Wrapper>
      <UsewebButton name='Button'>Report</UsewebButton>
      <UsewebButton name='Button1'>Cancel</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Cta'
      sx={{
        display: 'grid',
        width: '100%',
        height: '35px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
