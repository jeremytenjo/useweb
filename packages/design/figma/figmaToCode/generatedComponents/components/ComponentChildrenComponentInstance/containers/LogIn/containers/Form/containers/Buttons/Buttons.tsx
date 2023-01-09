import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export type ButtonsProps = any

export default function Buttons() {
  return (
    <Wrapper>
      <ContinueText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebButton
      data-id='Buttons'
      sx={{
        display: 'grid',
        width: '251px',
        height: '40px',
        color: 'rgba(41, 41, 41, 1)',
        backgroundColor: 'rgba(41, 41, 41, 1)',
        borderRadius: '6px',
        gridAutoFlow: 'column',
        gridGap: '5px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '24px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '24px',
      }}
      name='buttons'
    >
      {children}
    </UsewebButton>
  )
}

const ContinueText = () => {
  return (
    <UsewebText
      text={`Continue`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 100,
        fontSize: 16,
        lineHeight: '16px',
        textAlign: 'left',
      }}
    />
  )
}
