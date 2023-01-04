import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Label() {
  return (
    <Wrapper>
      <PasswordText />
      <MandatoryText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Label'
      sx={{
        display: 'grid',
        width: '100%',
        height: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'end',
        alignContent: 'end',
        justifyContent: 'space-between',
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

const PasswordText = () => {
  return (
    <UsewebText
      text={`Password`}
      sx={{
        color: 'rgba(41, 41, 41, 1)',
        fontWeight: 100,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '16px',
        textAlign: 'left',
      }}
    />
  )
}

const MandatoryText = () => {
  return (
    <UsewebText
      text={`Mandatory`}
      sx={{
        color: 'rgba(12, 8, 8, 1)',
        fontWeight: 100,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
