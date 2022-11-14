import React from 'react'
import Box from '@useweb/ui/Box'

import CardInfo from './CardInfo/CardInfo'

export default function EditingFalse() {
  return (
    <Wrapper>
      <CardInfo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='EditingFalse'
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: 'rgba(0, 51, 98, 1)',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 51, 98, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
