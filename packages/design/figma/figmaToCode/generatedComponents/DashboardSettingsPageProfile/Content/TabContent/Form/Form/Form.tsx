import React from 'react'
import Box from '@useweb/ui/Box'

import Left from './Left/Left'
import Right from './Right/Right'

export default function Form() {
  return (
    <Wrapper>
      <Left />
      <Right />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Form'
      sx={{
        display: 'grid',
        width: '238px',
        height: '202px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '40px',
        paddingTop: '20px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}
