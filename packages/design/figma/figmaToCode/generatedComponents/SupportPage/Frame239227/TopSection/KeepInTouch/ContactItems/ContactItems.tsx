import React from 'react'
import Box from '@useweb/ui/Box'

import ContactItem from './ContactItem/ContactItem'

export default function ContactItems() {
  return (
    <Wrapper>
      <ContactItem />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContactItems'
      sx={{
        display: 'grid',
        width: '206px',
        height: '60px',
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
