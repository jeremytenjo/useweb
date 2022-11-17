import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import LogIn from 'LogIn'
import Form from './containers/Form/Form'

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
    <Box
      data-id='LogIn'
      sx={{
        display: 'grid',
        width: '311px',
        height: '359px',
        color: 'rgba(216, 215, 234, 1)',
        backgroundColor: 'rgba(216, 215, 234, 1)',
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

const LogIn0Text = () => {
  return (
    <UsewebText
      text={'LogIn'}
      sx={{
        color: 'rgba(41, 41, 41, 1)',
        fontWeight: 700,
        fontSize: 22,
        fontFamily: 'Gotham',
        lineHeight: '22px',
        textAlign: 'left',
      }}
    />
  )
}
