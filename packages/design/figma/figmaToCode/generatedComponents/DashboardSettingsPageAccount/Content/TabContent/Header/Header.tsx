import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <ManageYourAccountText />
      <ChangeAccountDetailsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '224px',
        height: '92px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const ManageYourAccountText = () => {
  return (
    <UsewebText
      text={'Manage your account'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 20,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}

const ChangeAccountDetailsText = () => {
  return (
    <UsewebText
      text={'Change account details'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 13,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
