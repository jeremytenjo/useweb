import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Button from './Button/Button'

export default function Content() {
  return (
    <Wrapper>
      <DeleteAccountYourPerText />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '321px',
        height: '178px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const DeleteAccountYourPerText = () => {
  return (
    <UsewebText
      text={
        'Delete accountYour personal data will be deleted permanenty when you delete your account and your plan will be canceled.This action is irreversable.'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
