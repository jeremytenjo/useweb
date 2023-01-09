import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import LogIn from '../LogIn/LogIn'

export type ComponentChildrenComponentInstanceProps = any

export default function ComponentChildrenComponentInstance() {
  return (
    <Wrapper>
      <LogIn />
      <HelloText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='ComponentChildrenComponentInstance'
      sx={{
        display: 'grid',
        width: '431px',
        height: '465px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const HelloText = () => {
  return (
    <UsewebText
      text={`Hello`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 12,
        lineHeight: '12px',
        textAlign: 'left',
      }}
    />
  )
}
