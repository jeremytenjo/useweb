import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function LabelC2e5ff() {
  return (
    <Wrapper>
      <Text />
      <C2E5FfText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='LabelC2e5ff'
      sx={{
        display: 'grid',
        width: '301px',
        height: '50px',
        color: 'rgba(194, 229, 255, 1)',
        backgroundColor: 'rgba(194, 229, 255, 1)',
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
      text={`1.5`}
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

const C2E5FfText = () => {
  return (
    <UsewebText
      text={`#C2E5FF`}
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
