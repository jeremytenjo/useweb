import React from 'react'
import Box from '@useweb/ui/Box'

import Button from './Button/Button'
import Group47735 from './Group47735/Group47735'

export default function Group239182() {
  return (
    <Wrapper>
      <Button />
      <Group47735 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group239182'
      sx={{
        display: 'grid',
        width: '526.67px',
        height: '52px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
