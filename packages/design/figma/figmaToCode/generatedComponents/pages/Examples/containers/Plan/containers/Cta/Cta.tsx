import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export type CtaProps = any

export default function Cta() {
  return (
    <Wrapper>
      <UsewebButton name='Button'>Cancel Plan</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Cta'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '33px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
