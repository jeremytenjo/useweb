import React from 'react'
import Box from '@useweb/ui/Box'

import CardInfo from './CardInfo/CardInfo'
import AddCardForm from './AddCardForm/AddCardForm'

export default function EditingTrue() {
  return (
    <Wrapper>
      <CardInfo />
      <AddCardForm />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='EditingTrue'
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: 'rgba(0, 51, 98, 1)',
        backgroundColor: 'rgba(0, 51, 98, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
