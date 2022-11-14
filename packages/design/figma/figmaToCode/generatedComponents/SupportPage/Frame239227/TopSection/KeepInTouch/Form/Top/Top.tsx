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
        width: '718px',
        height: '73px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '30px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
