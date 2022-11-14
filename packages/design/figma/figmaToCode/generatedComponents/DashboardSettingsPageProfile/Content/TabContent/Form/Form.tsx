import React from 'react'
import Box from '@useweb/ui/Box'

import Form0 from './Form/Form'
import Form1 from './Form/Form'

export default function Form() {
  return (
    <Wrapper>
      <Form0 />
      <Form1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Form'
      sx={{
        display: 'grid',
        width: '1036px',
        height: '342px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
