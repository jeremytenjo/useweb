import React from 'react'
import Box from '@useweb/ui/Box'

import VuesaxLinearSearchNormal from './VuesaxLinearSearchNormal/VuesaxLinearSearchNormal'

export default function Frame239211() {
  return (
    <Wrapper>
      <VuesaxLinearSearchNormal />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239211'
      sx={{
        display: 'grid',
        width: '15.45px',
        height: '15.45px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
