import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type BottomLabelProps = any

export default function BottomLabel() {
  return (
    <Wrapper>
      <ForgotYourPasswordText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='BottomLabel'
      sx={{
        display: 'grid',
        width: '251px',
        height: '12px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '5px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '5px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const ForgotYourPasswordText = () => {
  return (
    <UsewebText
      text={`Forgot your password`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 300,
        fontSize: 12,
        lineHeight: '12px',
        textAlign: 'left',
      }}
    />
  )
}
