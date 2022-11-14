import React from 'react'
import Box from '@useweb/ui/Box'

import Top from './Top/Top'
import ContactForm from './ContactForm/ContactForm'

export default function Form() {
  return (
    <Wrapper>
      <Top />
      <ContactForm />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Form'
      sx={{
        display: 'grid',
        width: '734px',
        height: '315px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
