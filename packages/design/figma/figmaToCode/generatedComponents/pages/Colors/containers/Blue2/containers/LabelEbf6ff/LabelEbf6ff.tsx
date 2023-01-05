import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function LabelEbf6ff() {
  return (
    <Wrapper>
      <HelloText />
      <Hello1Text1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='LabelEbf6ff'
      sx={{
        display: 'grid',
        width: '301px',
        height: '50px',
        color: 'rgba(235, 246, 255, 1)',
        backgroundColor: 'rgba(235, 246, 255, 1)',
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

const HelloText = () => {
  return (
    <UsewebText
      text={`0.5`}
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

const Hello1Text1 = () => {
  return (
    <UsewebText
      text={`#EBF6FF`}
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
