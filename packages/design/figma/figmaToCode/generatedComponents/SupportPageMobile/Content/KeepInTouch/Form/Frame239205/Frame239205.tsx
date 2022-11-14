import React from 'react'
import Box from '@useweb/ui/Box'

import Top from './Top/Top'
import ContactForm from './ContactForm/ContactForm'

export default function Frame239205() {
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
      data-id='Frame239205'
      sx={{
        display: 'grid',
        width: '309px',
        height: '287.63px',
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
