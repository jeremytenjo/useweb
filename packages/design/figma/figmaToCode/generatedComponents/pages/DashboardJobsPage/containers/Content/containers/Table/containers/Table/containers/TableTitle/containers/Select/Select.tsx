import React from 'react'
import Box from '@useweb/ui/Box'

import CheckboxFalse from './containers/CheckboxFalse/CheckboxFalse'

export default function Select() {
  return (
    <Wrapper>
      <CheckboxFalse />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Select'
      sx={{
        display: 'grid',
        width: '24px',
        height: '40px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
