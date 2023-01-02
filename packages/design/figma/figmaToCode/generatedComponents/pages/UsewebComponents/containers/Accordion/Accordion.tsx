import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import UsewebText from '@useweb/ui/Text'

export default function Accordion() {
  return (
    <Wrapper>
      <Accordion0Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Accordion'
      sx={{
        display: 'grid',
        width: '87px',
        height: '36px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Accordion0Text = () => {
  return (
    <UsewebText
      text={`Accordion`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 13,
        fontFamily: 'Inter',
        lineHeight: '15.732954025268555px',
        textAlign: 'left',
      }}
    />
  )
}
