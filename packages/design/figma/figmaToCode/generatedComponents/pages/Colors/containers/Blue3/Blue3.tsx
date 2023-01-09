import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LabelD7edff from './containers/LabelD7edff/LabelD7edff'

export type Blue3Props = any

export default function Blue3() {
  return (
    <Wrapper>
      <LabelD7edff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Blue3'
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
