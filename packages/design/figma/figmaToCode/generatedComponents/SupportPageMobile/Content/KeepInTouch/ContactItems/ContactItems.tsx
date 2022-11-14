import React from 'react'
import Box from '@useweb/ui/Box'

import ContactItem from './ContactItem/ContactItem'
import ContactItem1 from './ContactItem/ContactItem'

export default function ContactItems() {
  return (
    <Wrapper>
      <ContactItem />
      <ContactItem1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContactItems'
      sx={{
        display: 'grid',
        width: '192.03px',
        height: '121.05px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '21.046077728271484px',
      }}
    >
      {children}
    </Box>
  )
}
