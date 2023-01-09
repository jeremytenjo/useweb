import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export type CtAsProps = any

export default function CtAs() {
  return (
    <Wrapper>
      <UsewebButton name='MakeOfferButton'>Make offer</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='CtAs'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '34px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
