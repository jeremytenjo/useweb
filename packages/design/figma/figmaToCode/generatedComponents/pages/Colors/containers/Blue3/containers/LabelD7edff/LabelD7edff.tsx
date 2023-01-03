import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function LabelD7edff() {
  return (
    <Wrapper>
      <Text />
      <D7EdffText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='LabelD7edff'
      sx={{
        display: 'grid',
        width: '301px',
        height: '50px',
        color: 'rgba(215, 237, 255, 1)',
        backgroundColor: 'rgba(215, 237, 255, 1)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '16px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Text = () => {
  return (
    <UsewebText
      text={`1`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '14.522727012634277px',
        textAlign: 'left',
      }}
    />
  )
}

const D7EdffText = () => {
  return (
    <UsewebText
      text={`#D7EDFF`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '14.522727012634277px',
        textAlign: 'left',
      }}
    />
  )
}
