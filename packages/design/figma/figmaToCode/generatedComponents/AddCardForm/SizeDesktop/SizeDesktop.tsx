import React from 'react'
import Box from '@useweb/ui/Box'

import Input from './Input/Input'
import SubmitButton from './SubmitButton/SubmitButton'
import Powered from './Powered/Powered'

export default function SizeDesktop() {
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
      data-id='SizeDesktop'
      sx={{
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
