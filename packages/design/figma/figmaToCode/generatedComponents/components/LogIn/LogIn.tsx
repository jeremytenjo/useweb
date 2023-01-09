import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Form from './containers/Form/Form'

export type LogInProps = any

export default function LogIn() {
  return (
    <Wrapper>
      <LogIn0Text />
      <Form />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='LogIn'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '311px',
        height: '355px',
        color: 'rgba(251, 255, 251, 1)',
        backgroundColor: 'rgba(251, 255, 251, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'row',
        gridGap: '30px',
        paddingLeft: '30px',
        paddingRight: '30px',
        paddingTop: '40px',
        paddingBottom: '40px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const LogIn0Text = () => {
  return (
    <UsewebText
      text={`LogIn`}
      sx={{
        color: 'rgba(41, 41, 41, 1)',
        fontWeight: 700,
        fontSize: 22,
        lineHeight: '22px',
        textAlign: 'left',
      }}
    />
  )
}
