import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export type ButtonProps = any

export default function Button() {
  return (
    <Wrapper>
      <JoinAsCreatorText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebButton
      data-id='Button'
      sx={{
        display: 'grid',
        width: '111px',
        height: '35px',
        color: 'rgba(249, 249, 249, 1)',
        backgroundColor: 'rgba(249, 249, 249, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '31px',
        paddingRight: '31px',
        paddingTop: '9px',
        paddingBottom: '9px',
      }}
      name='button'
    >
      {children}
    </UsewebButton>
  )
}

const JoinAsCreatorText = () => {
  return (
    <UsewebText
      text={`Cancel`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 700,
        fontSize: 14,
        lineHeight: '16.94318199157715px',
        textAlign: 'center',
      }}
    />
  )
}
