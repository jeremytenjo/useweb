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
        width: '100%',
        height: '349.23px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '17.238162994384766px',
      }}
    >
      {children}
    </Box>
  )
}
