import React from 'react'
import Box from '@useweb/ui/Box'

import Input from './Input/Input'
import SubmitButton from './SubmitButton/SubmitButton'

export default function AddCardForm() {
  return (
    <Wrapper>
      <Input />
      <SubmitButton />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='AddCardForm'
      sx={{
        display: 'grid',
        width: '721px',
        height: '388px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        color: 'rgba(0, 60, 115, 1)',
        backgroundColor: 'rgba(0, 60, 115, 1)',
        gridAutoFlow: 'row',
        gridGap: '40px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '20px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}
