import React from 'react'
import Box from '@useweb/ui/Box'

import Button from './Button/Button'

export default function Actions() {
  return (
    <Wrapper>
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Actions'
      sx={{
        display: 'grid',
        width: '1343px',
        height: '40px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
