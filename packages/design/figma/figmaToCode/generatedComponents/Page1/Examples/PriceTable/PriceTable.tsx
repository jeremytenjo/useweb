import React from 'react'
import Box from '@useweb/ui/Box'

import Plan from './Plan/Plan'

export default function PriceTable() {
  return (
    <Wrapper>
      <Plan />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PriceTable'
      sx={{
        display: 'grid',
        width: '1440px',
        height: '383px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
      }}
    >
      {children}
    </Box>
  )
}
