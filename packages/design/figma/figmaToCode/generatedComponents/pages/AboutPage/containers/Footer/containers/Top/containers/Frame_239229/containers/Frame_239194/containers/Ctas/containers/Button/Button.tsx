import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export type ButtonProps = any

export default function Button() {
  return (
    <Wrapper>
      <LabelText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebButton
      data-id='Button'
      sx={{
        display: 'grid',
        width: '155px',
        height: '50px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '20px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '13px',
        paddingBottom: '13px',
      }}
      name='button'
    >
      {children}
    </UsewebButton>
  )
}

const LabelText = () => {
  return (
    <UsewebText
      text={`Start Creating`}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 16,
        lineHeight: '24px',
        textAlign: 'center',
      }}
    />
  )
}
