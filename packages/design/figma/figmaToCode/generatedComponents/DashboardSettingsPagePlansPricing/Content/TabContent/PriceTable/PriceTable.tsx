import React from 'react'
import Box from '@useweb/ui/Box'

import Plan from './Plan/Plan'
import Plan1 from './Plan/Plan'
import Plan2 from './Plan/Plan'

export default function PriceTable() {
  return (
    <Wrapper>
      <Plan />
      <Plan1 />
      <Plan2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PriceTable'
      sx={{
        display: 'grid',
        width: '1198.21px',
        height: '607.06px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '35px',
      }}
    >
      {children}
    </Box>
  )
}
