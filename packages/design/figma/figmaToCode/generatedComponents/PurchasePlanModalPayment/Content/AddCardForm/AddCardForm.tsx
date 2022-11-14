import React from 'react'
import Box from '@useweb/ui/Box'

import Input from './Input/Input'
import SubmitButton from './SubmitButton/SubmitButton'
import Powered from './Powered/Powered'

export default function AddCardForm() {
  return (
    <Wrapper>
      <Input />
      <SubmitButton />
      <Powered />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='AddCardForm'
      sx={{
        display: 'grid',
        width: '384px',
        height: '459px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '40px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}
