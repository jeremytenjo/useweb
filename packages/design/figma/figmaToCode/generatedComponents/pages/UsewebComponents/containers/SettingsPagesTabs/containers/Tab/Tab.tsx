import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import UsewebText from '@useweb/ui/Text'

export default function Tab() {
  return (
    <Wrapper>
      <Tab0Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Tab'
      sx={{
        display: 'grid',
        width: '68px',
        height: '19px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Tab0Text = () => {
  return (
    <UsewebText
      text={`Account`}
      sx={{
        color: 'rgba(94, 94, 94, 1)',
        fontWeight: 700,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '19.363636016845703px',
        textAlign: 'center',
      }}
    />
  )
}
