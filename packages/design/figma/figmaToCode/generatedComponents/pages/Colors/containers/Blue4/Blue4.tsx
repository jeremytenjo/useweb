import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LabelC2e5ff from './containers/LabelC2e5ff/LabelC2e5ff'

export type Blue4Props = any

export default function Blue4() {
  return (
    <Wrapper>
      <LabelC2e5ff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Blue4'
      sx={{
        display: 'grid',
        width: '300px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
