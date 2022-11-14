import React from 'react'
import Box from '@useweb/ui/Box'

import Button from './Button/Button'

export default function Frame42920() {
  return (
    <Wrapper>
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42920'
      sx={{
        display: 'grid',
        width: '272px',
        height: '36px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '17.100269317626953px',
      }}
    >
      {children}
    </Box>
  )
}
