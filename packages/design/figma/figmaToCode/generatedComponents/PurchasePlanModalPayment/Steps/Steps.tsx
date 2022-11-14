import React from 'react'
import Box from '@useweb/ui/Box'

import Step from './Step/Step'
import Step1 from './Step/Step'

export default function Steps() {
  return (
    <Wrapper>
      <Step />
      <Step1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Steps'
      sx={{
        display: 'grid',
        width: '201px',
        height: '65px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '-18px',
      }}
    >
      {children}
    </Box>
  )
}
