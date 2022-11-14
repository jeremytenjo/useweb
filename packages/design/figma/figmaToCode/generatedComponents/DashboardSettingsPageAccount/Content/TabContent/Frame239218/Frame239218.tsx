import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Button from './Button/Button'

export default function Frame239218() {
  return (
    <Wrapper>
      <DeleteAccountText />
      <YourPersonalDataWillText />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239218'
      sx={{
        display: 'grid',
        width: '768px',
        height: '151px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const DeleteAccountText = () => {
  return (
    <UsewebText
      text={'Delete account'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 18,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}

const YourPersonalDataWillText = () => {
  return (
    <UsewebText
      text={
        'Your personal data will be deleted permanenty when you delete your account and your plan will be canceled.This action is irreversable.'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
