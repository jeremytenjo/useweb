import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LabelEbf6ff from './containers/LabelEbf6ff/LabelEbf6ff'

export type Blue2Props = any

export default function Blue2() {
  return (
    <Wrapper>
      <LabelEbf6ff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Blue2'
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
