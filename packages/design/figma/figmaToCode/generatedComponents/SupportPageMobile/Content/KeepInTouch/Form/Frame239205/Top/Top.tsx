import React from 'react'
import Box from '@useweb/ui/Box'

import ContactForm from './ContactForm/ContactForm'
import ContactForm1 from './ContactForm/ContactForm'

export default function Top() {
  return (
    <Wrapper>
      <ContactForm />
      <ContactForm1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Top'
      sx={{
        display: 'grid',
        width: '303.32px',
        height: '148.63px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
