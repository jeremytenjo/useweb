import React from 'react'
import Box from '@useweb/ui/Box'

import Category from './Category/Category'
import Category1 from './Category/Category'

export default function InfoPoints() {
  return (
    <Wrapper>
      <Category />
      <Category1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='InfoPoints'
      sx={{
        display: 'grid',
        width: '165px',
        height: '54px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
