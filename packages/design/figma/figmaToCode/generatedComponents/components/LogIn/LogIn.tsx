import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'

import LoginForm from './containers/LoginForm/LoginForm'

export type LogInProps = any

export default function LogIn() {
  return (
    <Wrapper>
      <Text
        text={`LogIn`}
        sx={{
          color: 'rgba(41, 41, 41, 1)',
          fontWeight: 700,
          fontSize: 22,
          lineHeight: '22px',
          textAlign: 'left',
        }}
      />
      <LoginForm />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='LogIn'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '311px',
        height: '355px',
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
    </Box>
  )
}
