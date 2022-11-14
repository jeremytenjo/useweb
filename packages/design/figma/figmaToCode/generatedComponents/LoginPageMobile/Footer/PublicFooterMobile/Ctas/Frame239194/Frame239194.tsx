import React from 'react'
import Box from '@useweb/ui/Box'

import Ctas from './Ctas/Ctas'

export default function Frame239194() {
  return (
    <Wrapper>
      <Ctas />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239194'
      sx={{
        display: 'grid',
        width: '172.24px',
        height: '37.26px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '15.776785850524902px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
